using Kaits.SharedKernel;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace Kaits.Infrastructure;

public abstract class AuditableEntityConfiguration<TEntity> : IEntityTypeConfiguration<TEntity>
    where TEntity : AuditableEntity
{
    public virtual void Configure(EntityTypeBuilder<TEntity> builder)
    {
        builder.Property(e => e.CreatedAt)
                .IsRequired();

        builder.Property(e => e.CreatedBy);

        builder.Property(e => e.UpdatedAt);

        builder.Property(e => e.UpdatedBy);

        builder.Property(e => e.IsActive).IsRequired();
    }
}
