using Microsoft.AspNetCore.Identity;
using backend_project.Models;

namespace backend_project.Data;

public static class DbSeeder
{
    public static async Task SeedAsync(IServiceProvider serviceProvider)
    {
        var roleManager = serviceProvider.GetRequiredService<RoleManager<Role>>();
        var userManager = serviceProvider.GetRequiredService<UserManager<User>>();

        // Seed Roles
        await SeedRolesAsync(roleManager);

        // Seed Admin User
        await SeedAdminUserAsync(userManager);

        // Seed Categories
        var dbContext = serviceProvider.GetRequiredService<ApplicationDbContext>();
        await SeedCategoriesAsync(dbContext);
    }

    private static async Task SeedRolesAsync(RoleManager<Role> roleManager)
    {
        string[] roleNames = { "Admin", "Teacher", "Student" };

        foreach (var roleName in roleNames)
        {
            if (!await roleManager.RoleExistsAsync(roleName))
            {
                var role = new Role(roleName)
                {
                    Description = $"{roleName} role",
                    IsActive = true
                };
                await roleManager.CreateAsync(role);
            }
        }
    }

    private static async Task SeedAdminUserAsync(UserManager<User> userManager)
    {
        var adminEmail = "admin@lms.com";
        var adminUser = await userManager.FindByEmailAsync(adminEmail);

        if (adminUser == null)
        {
            adminUser = new User
            {
                FirstName = "System",
                LastName = "Administrator",
                Email = adminEmail,
                UserName = adminEmail,
                EmailConfirmed = true,
                IsActive = true,
                CreatedAt = DateTime.UtcNow
            };

            var result = await userManager.CreateAsync(adminUser, "Admin@123456");
            if (result.Succeeded)
            {
                await userManager.AddToRoleAsync(adminUser, "Admin");
            }
        }
    }

    private static async Task SeedCategoriesAsync(ApplicationDbContext context)
    {
        if (!context.Categories.Any())
        {
            var categories = new List<Category>
            {
                new Category { Name = "Web Development", Slug = "web-development", Description = "Learn web development", IsActive = true, CreatedAt = DateTime.UtcNow },
                new Category { Name = "Data Science", Slug = "data-science", Description = "Learn data science", IsActive = true, CreatedAt = DateTime.UtcNow },
                new Category { Name = "Design", Slug = "design", Description = "Learn design", IsActive = true, CreatedAt = DateTime.UtcNow },
                new Category { Name = "Business", Slug = "business", Description = "Learn business", IsActive = true, CreatedAt = DateTime.UtcNow },
                new Category { Name = "Marketing", Slug = "marketing", Description = "Learn marketing", IsActive = true, CreatedAt = DateTime.UtcNow }
            };

            await context.Categories.AddRangeAsync(categories);
            await context.SaveChangesAsync();
        }
    }
}
