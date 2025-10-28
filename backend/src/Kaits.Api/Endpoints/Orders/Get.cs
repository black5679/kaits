using Kaits.Api.Extensions;
using Kaits.Api.Infrastructure;
using Kaits.Application.Abstractions.Messaging;
using Kaits.Application.Orders.Get;
using Kaits.SharedKernel;

namespace Kaits.Api.Endpoints.Orders;

public class Get : IEndpoint
{
    public void MapEndpoint(IEndpointRouteBuilder app)
    {
        app.MapGet(Tags.Orders, async (
            IQueryHandler<GetOrdersQuery, List<GetOrdersResponse>> handler,
            CancellationToken cancellationToken) =>
        {
            var query = new GetOrdersQuery();
            Result<List<GetOrdersResponse>> result = await handler.Handle(query, cancellationToken);

            return result.Match(Results.Ok, CustomResults.Problem);
        })
        .WithTags(Tags.Orders)
        .RequireAuthorization();
    }
}
