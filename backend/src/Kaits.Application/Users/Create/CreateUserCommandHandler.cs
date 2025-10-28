using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Kaits.Application.Abstractions.Authentication;
using Kaits.Application.Abstractions.Data;
using Kaits.Application.Abstractions.Messaging;
using Kaits.Application.Orders.Create;
using Kaits.Domain.Users;
using Kaits.SharedKernel;
using Microsoft.EntityFrameworkCore;

namespace Kaits.Application.Users.Create;
internal sealed class CreateUserCommandHandler(IApplicationDbContext context, IPasswordHasher passwordHasher) : ICommandHandler<CreateUserCommand, Guid>
{
    public async Task<Result<Guid>> Handle(CreateUserCommand command, CancellationToken cancellationToken)
    {
        if (await context.Users.AnyAsync(u => u.Email == command.Email, cancellationToken))
        {
            return Result.Failure<Guid>(UserErrors.EmailNotUnique);
        }

        var user = new User(command.Email, command.FirstName, command.LastName, passwordHasher.Hash(command.Password));

        user.Raise(new UserRegisteredDomainEvent(user.Id));

        context.Users.Add(user);

        await context.SaveChangesAsync(cancellationToken);

        return user.Id;
    }
}
