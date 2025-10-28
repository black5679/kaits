using Kaits.Application.Abstractions.Messaging;

namespace Kaits.Application.Customers.Get;
public sealed record GetCustomersQuery : IQuery<List<GetCustomersResponse>>;
