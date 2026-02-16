using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Doesta.Backend.Data;

namespace Doesta.Backend.Controllers;

[Route("api/[controller]")]
[ApiController]
public class DashboardController : ControllerBase
{
    private readonly AppDbContext _context;

    public DashboardController(AppDbContext context)
    {
        _context = context;
    }

    [HttpGet]
    public async Task<IActionResult> GetStats()
    {
        var projectCount = await _context.Projects.CountAsync();
        var blogCount = await _context.BlogPosts.CountAsync();
        var messageCount = await _context.ContactMessages.CountAsync();
        var recentProjects = await _context.Projects.OrderByDescending(p => p.Id).Take(5).ToListAsync();
        var recentMessages = await _context.ContactMessages.OrderByDescending(m => m.Id).Take(5).ToListAsync();

        return Ok(new
        {
            ProjectCount = projectCount,
            BlogCount = blogCount,
            MessageCount = messageCount,
            RecentProjects = recentProjects,
            RecentMessages = recentMessages
        });
    }
}
