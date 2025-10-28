using Kaits.SharedKernel;

namespace Kaits.Domain.Users;

public sealed record UserRegisteredDomainEvent(Guid UserId) : IDomainEvent;
