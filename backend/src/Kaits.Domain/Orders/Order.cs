using Kaits.Domain.Customers;
using Kaits.SharedKernel;

namespace Kaits.Domain.Orders;
public sealed class Order : AuditableEntity
{
    private readonly List<OrderDetail> _details = [];
    public DateTime OrderDate { get; private set; }
    public Guid CustomerId { get; private set; }
    public decimal Total { get; private set; }
    public IReadOnlyCollection<OrderDetail> Details => _details.AsReadOnly();
    public Customer Customer { get; }
    public Order() { }
    public Order(Guid customerId, DateTime orderDate)
    {
        CustomerId = customerId;
        OrderDate = orderDate;
    }
    public void AddDetail(Guid productId, string description, int quantity, decimal unitPrice)
    {
        OrderDetail detail = new(Id, productId, description, quantity, unitPrice);
        _details.Add(detail);
        RecalculateTotal();
    }
    public void RecalculateTotal() => Total = _details.Sum(d => d.Subtotal);
}
