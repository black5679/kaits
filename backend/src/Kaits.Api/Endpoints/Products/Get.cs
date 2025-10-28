using Kaits.Api.Extensions;
using Kaits.Api.Infrastructure;
using Kaits.Application.Abstractions.Messaging;
using Kaits.Application.Products.Get;
using Kaits.SharedKernel;

namespace Kaits.Api.Endpoints.Products;

internal sealed class Get : IEndpoint
{
    public void MapEndpoint(IEndpointRouteBuilder app)
    {
        app.MapGet(Tags.Products, async (
            IQueryHandler<GetProductsQuery, List<GetProductsResponse>> handler,
            CancellationToken cancellationToken) =>
        {
            var query = new GetProductsQuery();
            Result<List<GetProductsResponse>> result = await handler.Handle(query, cancellationToken);

            return result.Match(Results.Ok, CustomResults.Problem);
        })
        .WithTags(Tags.Products)
        .RequireAuthorization();
    }
}
