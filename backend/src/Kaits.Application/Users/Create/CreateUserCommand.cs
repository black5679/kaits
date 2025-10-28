using System;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Kaits.Application.Abstractions.Messaging;

namespace Kaits.Application.Users.Create;
public sealed record CreateUserCommand(string Email, string FirstName, string LastName, string Password) : ICommand<Guid>;
