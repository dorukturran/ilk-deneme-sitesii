using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Doesta.Backend.Data;
using Doesta.Backend.Models;

namespace Doesta.Backend.Controllers;

[Route("api/[controller]")]
[ApiController]
public class BlogController : ControllerBase
{
    private readonly AppDbContext _context;

    public BlogController(AppDbContext context)
    {
        _context = context;
    }

    [HttpGet]
    public async Task<ActionResult<IEnumerable<BlogPost>>> GetBlogPosts()
    {
        Console.WriteLine("GET /api/blog hit");
        return await _context.BlogPosts.OrderByDescending(b => b.PublishedDate).ToListAsync();
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<BlogPost>> GetBlogPost(int id)
    {
        Console.WriteLine($"GET /api/blog/{id} hit");
        var blogPost = await _context.BlogPosts.FindAsync(id);

        if (blogPost == null)
        {
            return NotFound();
        }

        return blogPost;
    }

    [HttpGet("slug/{slug}")]
    public async Task<ActionResult<BlogPost>> GetBlogPostBySlug(string slug)
    {
        Console.WriteLine($"GET /api/blog/slug/{slug} hit");
        var blogPost = await _context.BlogPosts.FirstOrDefaultAsync(b => b.Slug == slug);

        if (blogPost == null)
        {
            return NotFound();
        }

        return blogPost;
    }

    [HttpPost]
    public async Task<ActionResult<BlogPost>> PostBlog([FromForm] BlogPost blogPost, IFormFile? file)
    {
        if (file != null && file.Length > 0)
        {
            var fileName = Guid.NewGuid().ToString() + Path.GetExtension(file.FileName);
            var uploadPath = Path.Combine(Directory.GetCurrentDirectory(), "wwwroot", "uploads");
            
            if (!Directory.Exists(uploadPath)) Directory.CreateDirectory(uploadPath);
            
            var filePath = Path.Combine(uploadPath, fileName);
            using (var stream = new FileStream(filePath, FileMode.Create))
            {
                await file.CopyToAsync(stream);
            }

            blogPost.ImageUrl = $"{Request.Scheme}://{Request.Host}/uploads/{fileName}";
        }

        _context.BlogPosts.Add(blogPost);
        await _context.SaveChangesAsync();

        return CreatedAtAction("GetBlogPost", new { id = blogPost.Id }, blogPost);
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> PutBlog(int id, [FromForm] BlogPost blogPost, IFormFile? file)
    {
        if (id != blogPost.Id)
        {
            return BadRequest();
        }

        if (file != null && file.Length > 0)
        {
            var fileName = Guid.NewGuid().ToString() + Path.GetExtension(file.FileName);
            var uploadPath = Path.Combine(Directory.GetCurrentDirectory(), "wwwroot", "uploads");
            
            if (!Directory.Exists(uploadPath)) Directory.CreateDirectory(uploadPath);
            
            var filePath = Path.Combine(uploadPath, fileName);
            using (var stream = new FileStream(filePath, FileMode.Create))
            {
                await file.CopyToAsync(stream);
            }

            blogPost.ImageUrl = $"{Request.Scheme}://{Request.Host}/uploads/{fileName}";
        }
        else 
        {
            // Preserve existing ImageUrl
            var existingBlog = await _context.BlogPosts.AsNoTracking().FirstOrDefaultAsync(p => p.Id == id);
            if (existingBlog != null && string.IsNullOrEmpty(blogPost.ImageUrl))
            {
                blogPost.ImageUrl = existingBlog.ImageUrl;
            }
        }

        _context.Entry(blogPost).State = EntityState.Modified;

        try
        {
            await _context.SaveChangesAsync();
        }
        catch (DbUpdateConcurrencyException)
        {
            if (!BlogPostExists(id))
            {
                return NotFound();
            }
            else
            {
                throw;
            }
        }

        return NoContent();
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteBlogPost(int id)
    {
        var blogPost = await _context.BlogPosts.FindAsync(id);
        if (blogPost == null)
        {
            return NotFound();
        }

        _context.BlogPosts.Remove(blogPost);
        await _context.SaveChangesAsync();

        return NoContent();
    }

    private bool BlogPostExists(int id)
    {
        return _context.BlogPosts.Any(e => e.Id == id);
    }
}
