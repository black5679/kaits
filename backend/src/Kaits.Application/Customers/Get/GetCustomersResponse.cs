using Kaits.Application.Abstractions.Messaging;

namespace Kaits.Application.Customers.Get;
public sealed record GetCustomersResponse(Guid Id, string FullName, string DocumentNumber);
