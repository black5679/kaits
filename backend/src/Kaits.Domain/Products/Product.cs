using Kaits.SharedKernel;

namespace Kaits.Domain.Products;

public sealed class Product : AuditableEntity
{
    public string Description { get; private set; } = default!;
    public decimal UnitPrice { get; }
    public int StockQuantity { get; }
}
