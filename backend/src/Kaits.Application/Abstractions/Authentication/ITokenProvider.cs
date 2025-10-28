using Kaits.Domain.Users;

namespace Kaits.Application.Abstractions.Authentication;

public interface ITokenProvider
{
    string Create(User user);
}
