use Kaits;

insert into Users(Id, Email, FirstName, LastName, PasswordHash, CreatedAt, IsActive) values (NEWID(), 'black56717@gmail.com', 'Andre', 'Ramirez', '78C65D9CAD2A943394B2D9A036BC2A250385FE2B3200ABA27A21C0FAB5A00F68-ACDCE979EB3A4891980FC624219F1208', GETUTCDATE(), 1);

insert into Customer(Id, FullName, DocumentNumber, CreatedAt, IsActive) values (NEWID(), 'Andre Ramirez', '76577958', GETUTCDATE(), 1);

insert into Product(Id, Description, UnitPrice, CreatedAt, IsActive) values (NEWID(), 'Producto de ejemplo', 30, GETUTCDATE(), 1);
insert into Product(Id, Description, UnitPrice, CreatedAt, IsActive) values (NEWID(), 'Producto de ejemplo 2', 50, GETUTCDATE(), 1);
insert into Product(Id, Description, UnitPrice, CreatedAt, IsActive) values (NEWID(), 'Producto de ejemplo 3', 80, GETUTCDATE(), 1);