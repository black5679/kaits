using Kaits.Api.Extensions;
using Kaits.Api.Infrastructure;
using Kaits.Application.Abstractions.Messaging;
using Kaits.Application.Orders.Create;
using Kaits.SharedKernel;

namespace Kaits.Api.Endpoints.Orders;

internal sealed class Create : IEndpoint
{
    public void MapEndpoint(IEndpointRouteBuilder app)
    {
        app.MapPost(Tags.Orders, async (
            CreateOrderCommand command,
            ICommandHandler<CreateOrderCommand, Guid> handler,
            CancellationToken cancellationToken) =>
        {
            Result<Guid> result = await handler.Handle(command, cancellationToken);

            return result.Match(Results.Ok, CustomResults.Problem);
        })
        .WithTags(Tags.Orders)
        .RequireAuthorization();
    }
}
