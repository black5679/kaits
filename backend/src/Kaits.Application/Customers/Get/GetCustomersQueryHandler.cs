using Kaits.Application.Abstractions.Data;
using Kaits.Application.Abstractions.Messaging;
using Kaits.SharedKernel;
using Microsoft.EntityFrameworkCore;

namespace Kaits.Application.Customers.Get;
internal sealed class GetCustomersQueryHandler(IApplicationDbContext context) : IQueryHandler<GetCustomersQuery, List<GetCustomersResponse>>
{
    public async Task<Result<List<GetCustomersResponse>>> Handle(GetCustomersQuery query, CancellationToken cancellationToken)
    {
        List<GetCustomersResponse> customers = await context.Customers.Select(x => new GetCustomersResponse(x.Id, x.FullName, x.DocumentNumber)).ToListAsync(cancellationToken);
        return customers;
    }
}
