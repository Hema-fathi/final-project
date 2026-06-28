namespace Athary.Application.DTOs.Admin;

public sealed record AdminUserListItemDto
{
    public Guid Id { get; init; }
    public string Email { get; init; } = string.Empty;
    public string FirstName { get; init; } = string.Empty;
    public string LastName { get; init; } = string.Empty;
    public string Role { get; init; } = string.Empty;
    public bool IsBlocked { get; init; }
    public DateTime CreatedAt { get; init; }
}


