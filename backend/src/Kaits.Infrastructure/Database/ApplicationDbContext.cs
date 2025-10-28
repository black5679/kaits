using Kaits.Application.Abstractions.Authentication;
using Kaits.Application.Abstractions.Data;
using Kaits.Domain.Customers;
using Kaits.Domain.Orders;
using Kaits.Domain.Products;
using Kaits.Domain.Users;
using Kaits.Infrastructure.Authentication;
using Kaits.Infrastructure.DomainEvents;
using Kaits.SharedKernel;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.ChangeTracking;
using Microsoft.EntityFrameworkCore.Design;
using Microsoft.Extensions.Configuration;

namespace Kaits.Infrastructure.Database;
public sealed class ApplicationDbContext
    : DbContext, IApplicationDbContext
{
    private readonly IDomainEventsDispatcher domainEventsDispatcher;
    private readonly IUserContext userContext;
    private readonly IDateTimeProvider dateTimeProvider;
    public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options) : base(options) { }

    public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options, IDomainEventsDispatcher domainEventsDispatcher, IUserContext userContext, IDateTimeProvider dateTimeProvider)
        : base(options)
    {
        this.domainEventsDispatcher = domainEventsDispatcher;
        this.userContext = userContext;
        this.dateTimeProvider = dateTimeProvider;
    }
    public DbSet<User> Users { get; set; }
    public DbSet<Customer> Customers { get; set; }
    public DbSet<Product> Products { get; set; }
    public DbSet<Order> Orders { get; set; }
    public DbSet<OrderDetail> OrderDetails { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.ApplyConfigurationsFromAssembly(typeof(ApplicationDbContext).Assembly);
    }

    public override async Task<int> SaveChangesAsync(CancellationToken cancellationToken = default)
    {
        IEnumerable<EntityEntry<IAuditable>> entries = ChangeTracker.Entries<IAuditable>();
        DateTime utcNow = dateTimeProvider.UtcNow;

        foreach (EntityEntry<IAuditable> entry in entries)
        {
            if (entry.State == EntityState.Added)
            {
                entry.Entity.CreatedAt = utcNow;
                entry.Entity.CreatedBy = userContext.UserId;
                entry.Entity.IsActive = true;
            }

            if (entry.State == EntityState.Modified)
            {
                entry.Entity.UpdatedAt = utcNow;
                entry.Entity.UpdatedBy = userContext.UserId;
            }
        }

        int result = await base.SaveChangesAsync(cancellationToken);

        await PublishDomainEventsAsync();

        return result;
    }

    private async Task PublishDomainEventsAsync()
    {
        var domainEvents = ChangeTracker
            .Entries<Entity>()
            .Select(entry => entry.Entity)
            .SelectMany(entity =>
            {
                List<IDomainEvent> domainEvents = entity.DomainEvents;

                entity.ClearDomainEvents();

                return domainEvents;
            })
            .ToList();

        await domainEventsDispatcher.DispatchAsync(domainEvents);
    }
    public class ApplicationDbContextFactory : IDesignTimeDbContextFactory<ApplicationDbContext>
    {
        public ApplicationDbContext CreateDbContext(string[] args)
        {
            var optionsBuilder = new DbContextOptionsBuilder<ApplicationDbContext>();
            string path = Path.Combine(Directory.GetCurrentDirectory(), "../Kaits.Api");
            IConfigurationRoot configuration = new ConfigurationBuilder()
                .SetBasePath(path)
                .AddJsonFile("appsettings.Development.json")
                .Build();

            string? connectionString = configuration.GetConnectionString("Database");
            optionsBuilder.UseSqlServer(connectionString);

            return new ApplicationDbContext(optionsBuilder.Options);
        }
    }
}
