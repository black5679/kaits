using Kaits.Domain.Orders;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace Kaits.Infrastructure.Orders;

internal sealed class OrderDetailConfiguration : IEntityTypeConfiguration<OrderDetail>
{
    public void Configure(EntityTypeBuilder<OrderDetail> builder)
    {
        builder.ToTable("OrderDetail");
        builder.HasOne(x => x.Product).WithMany().HasForeignKey(x => x.ProductId);
        builder.Property(p => p.UnitPrice).IsRequired().HasPrecision(10, 2);
        builder.Property(p => p.Subtotal).IsRequired().HasPrecision(10, 2);
    }
}
