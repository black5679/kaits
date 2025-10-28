using Kaits.SharedKernel;

namespace Kaits.Domain.Customers
    ;
public sealed class Customer : AuditableEntity
{
    public string FullName { get; private set; } = default!;
    public string DocumentNumber { get; private set; } = default!;
}
