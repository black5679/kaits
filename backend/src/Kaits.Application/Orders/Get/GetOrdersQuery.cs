using Kaits.Application.Abstractions.Messaging;

namespace Kaits.Application.Orders.Get;
public sealed record GetOrdersQuery : IQuery<List<GetOrdersResponse>>;
