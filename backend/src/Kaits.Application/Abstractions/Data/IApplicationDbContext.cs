using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Kaits.Domain.Customers;
using Kaits.Domain.Orders;
using Kaits.Domain.Products;
using Kaits.Domain.Users;
using Microsoft.EntityFrameworkCore;

namespace Kaits.Application.Abstractions.Data;

public interface IApplicationDbContext
{
    DbSet<User> Users { get; }
    DbSet<Customer> Customers { get; }
    DbSet<Product> Products { get; }
    DbSet<Order> Orders { get; }
    DbSet<OrderDetail> OrderDetails { get; }
    Task<int> SaveChangesAsync(CancellationToken cancellationToken = default);
}
