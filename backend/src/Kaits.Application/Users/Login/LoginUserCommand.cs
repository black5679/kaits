using Kaits.Application.Abstractions.Messaging;

namespace Kaits.Application.Users.Login;

public sealed record LoginUserCommand(string Email, string Password) : ICommand<string>;
