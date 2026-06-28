using FluentValidation;
using backend_project.DTOs.Order;

namespace backend_project.Validators.Order;

public class CreateOrderValidator : AbstractValidator<CreateOrderRequest>
{
    public CreateOrderValidator()
    {
        When(x => !string.IsNullOrEmpty(x.CouponCode), () =>
        {
            RuleFor(x => x.CouponCode)
                .NotEmpty().WithMessage("CouponCode must not be empty.");
        });
    }
}
