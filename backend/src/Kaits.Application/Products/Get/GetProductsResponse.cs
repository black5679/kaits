using Kaits.Application.Abstractions.Messaging;

namespace Kaits.Application.Products.Get;
public sealed record GetProductsResponse(Guid Id, string Description, decimal UnitPrice, int StockQuantity);
