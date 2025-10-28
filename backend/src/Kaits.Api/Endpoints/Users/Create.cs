using Kaits.Api.Extensions;
using Kaits.Api.Infrastructure;
using Kaits.Application.Abstractions.Messaging;
using Kaits.Application.Users.Create;
using Kaits.SharedKernel;

namespace Kaits.Api.Endpoints.Users;

public class Create : IEndpoint
{
    public void MapEndpoint(IEndpointRouteBuilder app)
    {
        app.MapPost(Tags.Users, async (
            CreateUserCommand command,
            ICommandHandler<CreateUserCommand, Guid> handler,
            CancellationToken cancellationToken) =>
        {

            Result<Guid> result = await handler.Handle(command, cancellationToken);

            return result.Match(Results.Ok, CustomResults.Problem);
        })
        .WithTags(Tags.Users)
        .RequireAuthorization();
    }
}
