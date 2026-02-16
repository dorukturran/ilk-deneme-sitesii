using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Doesta.Backend.Data;
using Doesta.Backend.Models;

namespace Doesta.Backend.Controllers;

[Route("api/[controller]")]
[ApiController]
public class ServicesController : ControllerBase
{
    private readonly AppDbContext _context;

    public ServicesController(AppDbContext context)
    {
        _context = context;
    }

    [HttpGet]
    public async Task<ActionResult<IEnumerable<Service>>> GetServices()
    {
        return await _context.Services.ToListAsync();
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<Service>> GetService(int id)
    {
        var service = await _context.Services.FindAsync(id);

        if (service == null)
        {
            return NotFound();
        }

        return service;
    }

    [HttpPost]
    // [FromForm] is crucial for multipart/form-data
    public async Task<ActionResult<Service>> PostService([FromForm] Service service, IFormFile? file)
    {
        // Handle file upload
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

            // Set the public URL for the image
            service.ImageUrl = $"{Request.Scheme}://{Request.Host}/uploads/{fileName}";
        }

        _context.Services.Add(service);
        await _context.SaveChangesAsync();

        return CreatedAtAction("GetService", new { id = service.Id }, service);
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> PutService(int id, [FromForm] Service service, IFormFile? file)
    {
        // For FormData, id might come as string inside the body, but usually route parameter binds first.
        // However, Ensure the object's Id matches the route.
        if (id != service.Id)
        {
            return BadRequest();
        }

        // 1. Handle File Upload (New File)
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

            service.ImageUrl = $"{Request.Scheme}://{Request.Host}/uploads/{fileName}";
        }
        else 
        {
             // 2. Preserve existing ImageUrl if no new file is uploaded
             // When using [FromForm], if ImageUrl is not sent, it might be null.
             // We need to fetch the existing entity to keep the old URL if the new one is empty.
             
             // Check if ImageUrl was sent in the form data (e.g. as a hidden field)
             if (string.IsNullOrEmpty(service.ImageUrl))
             {
                 var existingService = await _context.Services.AsNoTracking().FirstOrDefaultAsync(p => p.Id == id);
                 if (existingService != null)
                 {
                     service.ImageUrl = existingService.ImageUrl;
                 }
             }
        }

        _context.Entry(service).State = EntityState.Modified;

        try
        {
            await _context.SaveChangesAsync();
        }
        catch (DbUpdateConcurrencyException)
        {
            if (!ServiceExists(id))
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
    public async Task<IActionResult> DeleteService(int id)
    {
        var service = await _context.Services.FindAsync(id);
        if (service == null)
        {
            return NotFound();
        }

        _context.Services.Remove(service);
        await _context.SaveChangesAsync();

        return NoContent();
    }

    private bool ServiceExists(int id)
    {
        return _context.Services.Any(e => e.Id == id);
    }
}
