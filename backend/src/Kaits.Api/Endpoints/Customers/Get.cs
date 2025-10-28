using Kaits.Api.Extensions;
using Kaits.Api.Infrastructure;
using Kaits.Application.Abstractions.Messaging;
using Kaits.Application.Customers.Get;
using Kaits.SharedKernel;

namespace Kaits.Api.Endpoints.Customers;

internal sealed class Get : IEndpoint
{
    public void MapEndpoint(IEndpointRouteBuilder app)
    {
        app.MapGet(Tags.Customers, async (
            IQueryHandler<GetCustomersQuery, List<GetCustomersResponse>> handler,
            CancellationToken cancellationToken) =>
        {
            var query = new GetCustomersQuery();
            Result<List<GetCustomersResponse>> result = await handler.Handle(query, cancellationToken);

            return result.Match(Results.Ok, CustomResults.Problem);
        })
        .WithTags(Tags.Customers)
        .RequireAuthorization();
    }
}
