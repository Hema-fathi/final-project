using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using backend_project.Models;
using backend_project.DTOs;

namespace backend_project.Controllers;

public class AdminUserDto
{
    public Guid Id { get; set; }
    public string FirstName { get; set; } = string.Empty;
    public string LastName { get; set; } = string.Empty;
    public string Email { get; set; } = string.Empty;
    public string Role { get; set; } = string.Empty;
    public bool IsBlocked { get; set; }
    public DateTime CreatedAt { get; set; }
}

[ApiController]
[Route("api/admin/users")]
[Authorize(Roles = "Admin")]
public class AdminUserController : ControllerBase
{
    private readonly UserManager<User> _userManager;

    public AdminUserController(UserManager<User> userManager)
    {
        _userManager = userManager;
    }

    [HttpGet]
    public async Task<IActionResult> GetUsers()
    {
        var users = await _userManager.Users.ToListAsync();
        var userDtos = new List<AdminUserDto>();

        foreach (var user in users)
        {
            var roles = await _userManager.GetRolesAsync(user);
            userDtos.Add(new AdminUserDto
            {
                Id = user.Id,
                FirstName = user.FirstName ?? string.Empty,
                LastName = user.LastName ?? string.Empty,
                Email = user.Email ?? string.Empty,
                Role = roles.FirstOrDefault() ?? "User",
                IsBlocked = !user.IsActive,
                CreatedAt = user.CreatedAt
            });
        }

        return Ok(ApiResponse<IEnumerable<AdminUserDto>>.SuccessResponse(userDtos.OrderByDescending(u => u.CreatedAt)));
    }

    [HttpPut("{id}/toggle-block")]
    public async Task<IActionResult> ToggleUserBlock(Guid id)
    {
        var user = await _userManager.FindByIdAsync(id.ToString());
        if (user == null)
            return NotFound(ApiResponse<object>.FailureResponse("User not found"));

        user.IsActive = !user.IsActive;
        await _userManager.UpdateAsync(user);

        return Ok(ApiResponse<object>.SuccessResponse(null, "User status updated successfully"));
    }
}
