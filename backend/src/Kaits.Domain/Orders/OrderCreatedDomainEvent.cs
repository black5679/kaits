using Kaits.SharedKernel;

namespace Kaits.Domain.Orders;
public sealed record OrderCreatedDomainEvent(Guid OrderId) : IDomainEvent;
