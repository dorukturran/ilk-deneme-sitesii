using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Doesta.Backend.Data;
using Doesta.Backend.Models;

namespace Doesta.Backend.Controllers;

[Route("api/[controller]")]
public class PartnersController : ControllerBase
{
    private readonly AppDbContext _context;

    public PartnersController(AppDbContext context)
    {
        _context = context;
    }

    [HttpGet]
    public async Task<ActionResult<IEnumerable<Partner>>> GetPartners()
    {
        return await _context.Partners.Where(p => p.IsActive).OrderBy(p => p.Order).ToListAsync();
    }
    
    [HttpGet("admin")]
    public async Task<ActionResult<IEnumerable<Partner>>> GetAllPartners()
    {
        return await _context.Partners.OrderBy(p => p.Order).ToListAsync();
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<Partner>> GetPartner(int id)
    {
        var partner = await _context.Partners.FindAsync(id);

        if (partner == null)
        {
            return NotFound();
        }

        return partner;
    }

    [HttpPost]
    public async Task<IActionResult> PostPartner()
    {
        try 
        {
            if (!Request.HasFormContentType)
                return BadRequest("Geçersiz içerik tipi. multipart/form-data bekleniyor.");

            var form = await Request.ReadFormAsync();
            
            var partner = new Partner
            {
                Name = form["Name"].ToString() ?? string.Empty,
                WebsiteUrl = form["WebsiteUrl"].ToString(),
                Order = int.TryParse(form["Order"], out var order) ? order : 0,
                IsActive = bool.TryParse(form["IsActive"], out var isActive) ? isActive : true,
                LogoUrl = form["LogoUrl"].ToString() ?? string.Empty
            };

            var file = form.Files.GetFile("file");
            if (file != null && file.Length > 0)
            {
                var fileName = Guid.NewGuid().ToString() + Path.GetExtension(file.FileName);
                var uploadPath = Path.Combine(Directory.GetCurrentDirectory(), "wwwroot", "uploads", "partners");
                
                if (!Directory.Exists(uploadPath)) Directory.CreateDirectory(uploadPath);
                
                var filePath = Path.Combine(uploadPath, fileName);
                using (var stream = new FileStream(filePath, FileMode.Create))
                {
                    await file.CopyToAsync(stream);
                }

                var baseUrl = $"{Request.Scheme}://{Request.Host}";
                partner.LogoUrl = $"{baseUrl}/uploads/partners/{fileName}";
            }

            _context.Partners.Add(partner);
            await _context.SaveChangesAsync();

            return Ok(partner);
        }
        catch (Exception ex)
        {
            return BadRequest($"Hata: {ex.Message}");
        }
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> PutPartner(int id)
    {
        try 
        {
            if (!Request.HasFormContentType)
                return BadRequest("Geçersiz içerik tipi. multipart/form-data bekleniyor.");

            var form = await Request.ReadFormAsync();
            var partner = await _context.Partners.FindAsync(id);
            
            if (partner == null) return NotFound();

            if (form.ContainsKey("Name")) partner.Name = form["Name"].ToString();
            if (form.ContainsKey("WebsiteUrl")) partner.WebsiteUrl = form["WebsiteUrl"].ToString();
            if (form.ContainsKey("Order")) partner.Order = int.TryParse(form["Order"], out var order) ? order : partner.Order;
            if (form.ContainsKey("IsActive")) partner.IsActive = bool.TryParse(form["IsActive"], out var isActive) ? isActive : partner.IsActive;
            
            var file = form.Files.GetFile("file");
            if (file != null && file.Length > 0)
            {
                var fileName = Guid.NewGuid().ToString() + Path.GetExtension(file.FileName);
                var uploadPath = Path.Combine(Directory.GetCurrentDirectory(), "wwwroot", "uploads", "partners");
                
                if (!Directory.Exists(uploadPath)) Directory.CreateDirectory(uploadPath);
                
                var filePath = Path.Combine(uploadPath, fileName);
                using (var stream = new FileStream(filePath, FileMode.Create))
                {
                    await file.CopyToAsync(stream);
                }

                var baseUrl = $"{Request.Scheme}://{Request.Host}";
                partner.LogoUrl = $"{baseUrl}/uploads/partners/{fileName}";
            }
            else if (form.ContainsKey("LogoUrl"))
            {
                partner.LogoUrl = form["LogoUrl"].ToString();
            }

            _context.Entry(partner).State = EntityState.Modified;
            await _context.SaveChangesAsync();
            return NoContent();
        }
        catch (Exception ex)
        {
            return BadRequest($"Hata: {ex.Message}");
        }
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> DeletePartner(int id)
    {
        var partner = await _context.Partners.FindAsync(id);
        if (partner == null)
        {
            return NotFound();
        }

        _context.Partners.Remove(partner);
        await _context.SaveChangesAsync();

        return NoContent();
    }

    private bool PartnerExists(int id)
    {
        return _context.Partners.Any(e => e.Id == id);
    }
}
