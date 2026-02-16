using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Doesta.Backend.Data;
using Doesta.Backend.Models;

namespace Doesta.Backend.Controllers;

[Route("api/[controller]")]
public class ReferencesController : ControllerBase
{
    private readonly AppDbContext _context;

    public ReferencesController(AppDbContext context)
    {
        _context = context;
    }

    [HttpGet]
    public async Task<ActionResult<IEnumerable<Reference>>> GetReferences()
    {
        return await _context.References.Where(r => r.IsActive).OrderBy(r => r.Order).ToListAsync();
    }
    
    [HttpGet("admin")]
    public async Task<ActionResult<IEnumerable<Reference>>> GetAllReferences()
    {
        return await _context.References.OrderBy(r => r.Order).ToListAsync();
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<Reference>> GetReference(int id)
    {
        var reference = await _context.References.FindAsync(id);

        if (reference == null)
        {
            return NotFound();
        }

        return reference;
    }

    [HttpPost]
    public async Task<IActionResult> PostReference()
    {
        try 
        {
            if (!Request.HasFormContentType)
                return BadRequest("Geçersiz içerik tipi. multipart/form-data bekleniyor.");

            var form = await Request.ReadFormAsync();
            
            var reference = new Reference
            {
                Name = form["Name"].ToString() ?? string.Empty,
                Order = int.TryParse(form["Order"], out var order) ? order : 0,
                IsActive = bool.TryParse(form["IsActive"], out var isActive) ? isActive : true,
                LogoUrl = form["LogoUrl"].ToString() ?? string.Empty
            };

            var file = form.Files.GetFile("file");
            if (file != null && file.Length > 0)
            {
                var fileName = Guid.NewGuid().ToString() + Path.GetExtension(file.FileName);
                var uploadPath = Path.Combine(Directory.GetCurrentDirectory(), "wwwroot", "uploads", "references");
                
                if (!Directory.Exists(uploadPath)) Directory.CreateDirectory(uploadPath);
                
                var filePath = Path.Combine(uploadPath, fileName);
                using (var stream = new FileStream(filePath, FileMode.Create))
                {
                    await file.CopyToAsync(stream);
                }

                var baseUrl = $"{Request.Scheme}://{Request.Host}";
                reference.LogoUrl = $"{baseUrl}/uploads/references/{fileName}";
            }

            _context.References.Add(reference);
            await _context.SaveChangesAsync();

            return Ok(reference);
        }
        catch (Exception ex)
        {
            return BadRequest($"Hata: {ex.Message}");
        }
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> PutReference(int id)
    {
        try 
        {
            if (!Request.HasFormContentType)
                return BadRequest("Geçersiz içerik tipi. multipart/form-data bekleniyor.");

            var form = await Request.ReadFormAsync();
            var reference = await _context.References.FindAsync(id);
            
            if (reference == null) return NotFound();

            if (form.ContainsKey("Name")) reference.Name = form["Name"].ToString();
            if (form.ContainsKey("Order")) reference.Order = int.TryParse(form["Order"], out var order) ? order : reference.Order;
            if (form.ContainsKey("IsActive")) reference.IsActive = bool.TryParse(form["IsActive"], out var isActive) ? isActive : reference.IsActive;
            
            var file = form.Files.GetFile("file");
            if (file != null && file.Length > 0)
            {
                var fileName = Guid.NewGuid().ToString() + Path.GetExtension(file.FileName);
                var uploadPath = Path.Combine(Directory.GetCurrentDirectory(), "wwwroot", "uploads", "references");
                
                if (!Directory.Exists(uploadPath)) Directory.CreateDirectory(uploadPath);
                
                var filePath = Path.Combine(uploadPath, fileName);
                using (var stream = new FileStream(filePath, FileMode.Create))
                {
                    await file.CopyToAsync(stream);
                }

                var baseUrl = $"{Request.Scheme}://{Request.Host}";
                reference.LogoUrl = $"{baseUrl}/uploads/references/{fileName}";
            }
            else if (form.ContainsKey("LogoUrl"))
            {
                reference.LogoUrl = form["LogoUrl"].ToString();
            }

            _context.Entry(reference).State = EntityState.Modified;
            await _context.SaveChangesAsync();
            return NoContent();
        }
        catch (Exception ex)
        {
            return BadRequest($"Hata: {ex.Message}");
        }
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteReference(int id)
    {
        var reference = await _context.References.FindAsync(id);
        if (reference == null)
        {
            return NotFound();
        }

        _context.References.Remove(reference);
        await _context.SaveChangesAsync();

        return NoContent();
    }

    private bool ReferenceExists(int id)
    {
        return _context.References.Any(e => e.Id == id);
    }
}
