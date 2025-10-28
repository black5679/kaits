using Kaits.Application.Abstractions.Messaging;

namespace Kaits.Application.Products.Get;
public sealed record GetProductsQuery : IQuery<List<GetProductsResponse>>;
