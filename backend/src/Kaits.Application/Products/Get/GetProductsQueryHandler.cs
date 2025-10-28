using Kaits.Application.Abstractions.Data;
using Kaits.Application.Abstractions.Messaging;
using Kaits.SharedKernel;
using Microsoft.EntityFrameworkCore;

namespace Kaits.Application.Products.Get;
internal sealed class GetProductsQueryHandler(IApplicationDbContext context) : IQueryHandler<GetProductsQuery, List<GetProductsResponse>>
{
    public async Task<Result<List<GetProductsResponse>>> Handle(GetProductsQuery query, CancellationToken cancellationToken)
    {
        List<GetProductsResponse> products = await context.Products.Select(x => new GetProductsResponse(x.Id, x.Description, x.UnitPrice, x.StockQuantity)).ToListAsync(cancellationToken);
        return products;
    }
}
