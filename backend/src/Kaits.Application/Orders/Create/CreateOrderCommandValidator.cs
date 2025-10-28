using FluentValidation;

namespace Kaits.Application.Orders.Create;

public class CreateOrderCommandValidator : AbstractValidator<CreateOrderCommand>
{
    public CreateOrderCommandValidator()
    {
        RuleForEach(x => x.Details).SetValidator(new CreateOrderDetailRequestValidator());
    }
}
public class CreateOrderDetailRequestValidator : AbstractValidator<CreateOrderDetailCommand>
{
    public CreateOrderDetailRequestValidator()
    {
        RuleFor(x => x.Quantity)
            .GreaterThan(0).WithMessage("La cantidad debe ser mayor a 0.");

        RuleFor(x => x.UnitPrice)
            .GreaterThanOrEqualTo(0).WithMessage("El precio debe ser mayor o igual a 0.");

        RuleFor(x => x.Description)
            .NotEmpty().WithMessage("El producto debe tener una descripción.");
    }
}
