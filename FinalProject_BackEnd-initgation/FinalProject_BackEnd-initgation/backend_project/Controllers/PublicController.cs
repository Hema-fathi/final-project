using Microsoft.AspNetCore.Mvc;
using backend_project.DTOs.Course;
using backend_project.Services.Interfaces;

namespace backend_project.Controllers;

[ApiController]
[Route("api/public")]
public class PublicController : ControllerBase
{
    private readonly IPublicCourseService _publicCourseService;

    public PublicController(IPublicCourseService publicCourseService)
    {
        _publicCourseService = publicCourseService;
    }

    [HttpGet("landing")]
    public async Task<IActionResult> GetLanding()
    {
        var stats = await _publicCourseService.GetPlatformStatsAsync();
        var coursesResult = await _publicCourseService.GetPublishedCoursesAsync(new PublicCourseFilterDto { PageSize = 3 });

        var landingDto = new
        {
            Stats = stats,
            Testimonials = new[]
            {
                new { 
                    Id = Guid.NewGuid().ToString(), 
                    Name = "سارة الهذلي", 
                    Role = "طالبة", 
                    Content = "دورات منصة آثاري رائعة وسلسة ومليئة بالدروس المفصلة والمعلومات الدقيقة.", 
                    Rating = 5 
                },
                new { 
                    Id = Guid.NewGuid().ToString(), 
                    Name = "م. فيصل الشهري", 
                    Role = "مهندس", 
                    Content = "بصفتي مهندساً ومحباً للتراث، أبهرتني الجودة العالية للمادة العلمية.", 
                    Rating = 5 
                }
            },
            FeaturedCourses = coursesResult.Items
        };

        return Ok(backend_project.DTOs.ApiResponse<object>.SuccessResponse(landingDto));
    }
}
