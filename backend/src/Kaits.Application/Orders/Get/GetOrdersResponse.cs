using Kaits.Application.Abstractions.Messaging;

namespace Kaits.Application.Orders.Get;
public sealed record GetOrdersResponse(Guid Id, DateTime OrderDate, decimal Total, string Customer);
