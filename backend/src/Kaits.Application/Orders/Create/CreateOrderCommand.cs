using Kaits.Application.Abstractions.Messaging;

namespace Kaits.Application.Orders.Create;
public sealed record CreateOrderCommand(Guid CustomerId, List<CreateOrderDetailCommand> Details) : ICommand<Guid>;
public sealed record CreateOrderDetailCommand(Guid ProductId, string Description, int Quantity, decimal UnitPrice);
