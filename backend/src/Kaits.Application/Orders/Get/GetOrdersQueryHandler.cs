using Kaits.Application.Abstractions.Data;
using Kaits.Application.Abstractions.Messaging;
using Kaits.SharedKernel;
using Microsoft.EntityFrameworkCore;

namespace Kaits.Application.Orders.Get;
internal sealed class GetOrdersQueryHandler(IApplicationDbContext context) : IQueryHandler<GetOrdersQuery, List<GetOrdersResponse>>
{
    public async Task<Result<List<GetOrdersResponse>>> Handle(GetOrdersQuery query, CancellationToken cancellationToken)
    {
        List<GetOrdersResponse> orders = await (from order in context.Orders.Where(x => x.IsActive)
                                                join customer in context.Customers on order.CustomerId equals customer.Id
                                                select new GetOrdersResponse(order.Id, order.OrderDate, order.Total, customer.FullName)).ToListAsync(cancellationToken);
        return orders.OrderByDescending(x => x.OrderDate).ToList();
    }
}
