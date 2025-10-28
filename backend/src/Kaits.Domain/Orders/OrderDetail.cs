using Kaits.Domain.Products;
using Kaits.SharedKernel;

namespace Kaits.Domain.Orders;
public sealed class OrderDetail : Entity
{
    public Guid OrderId { get; private set; }
    public Guid ProductId { get; private set; }
    public string Description { get; private set; } = default!;
    public int Quantity { get; private set; }
    public decimal UnitPrice { get; private set; }
    public decimal Subtotal { get; private set; }
    public Order Order { get; }
    public Product Product { get; }
    public OrderDetail() { }
    public OrderDetail(Guid orderId, Guid productId, string description, int quantity, decimal unitPrice)
    {
        OrderId = orderId;
        ProductId = productId;
        Description = description;
        Quantity = quantity;
        UnitPrice = unitPrice;
        Subtotal = quantity * unitPrice;
    }
}
