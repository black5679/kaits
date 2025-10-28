using Kaits.Application.Abstractions.Data;
using Kaits.Application.Abstractions.Messaging;
using Kaits.Domain.Orders;
using Kaits.SharedKernel;

namespace Kaits.Application.Orders.Create;
internal sealed class CreateOrderCommandHandler(IApplicationDbContext context, IDateTimeProvider dateTimeProvider) : ICommandHandler<CreateOrderCommand, Guid>
{
    public async Task<Result<Guid>> Handle(CreateOrderCommand command, CancellationToken cancellationToken)
    {
        DateTime utcNow = dateTimeProvider.UtcNow;
        Order order = new(command.CustomerId, utcNow);
        foreach (CreateOrderDetailCommand detail in command.Details)
        {
            order.AddDetail(detail.ProductId, detail.Description, detail.Quantity, detail.UnitPrice);
        }
        order.Raise(new OrderCreatedDomainEvent(order.Id));
        await context.Orders.AddAsync(order, cancellationToken);
        await context.SaveChangesAsync(cancellationToken);
        return order.Id;
    }
}
