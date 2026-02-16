using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Doesta.Backend.Data;
using Doesta.Backend.Models;

namespace Doesta.Backend.Controllers;

[Route("api/[controller]")]
[ApiController]
public class MessagesController : ControllerBase
{
    private readonly AppDbContext _context;

    public MessagesController(AppDbContext context)
    {
        _context = context;
    }

    [HttpGet]
    public async Task<ActionResult<IEnumerable<ContactMessage>>> GetMessages()
    {
        return await _context.ContactMessages.OrderByDescending(m => m.SentDate).ToListAsync();
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<ContactMessage>> GetMessage(int id)
    {
        var message = await _context.ContactMessages.FindAsync(id);

        if (message == null)
        {
            return NotFound();
        }

        return message;
    }

    [HttpPost]
    public async Task<ActionResult<ContactMessage>> PostMessage(ContactMessage message)
    {
        message.SentDate = DateTime.UtcNow;
        message.IsRead = false;
        
        _context.ContactMessages.Add(message);
        await _context.SaveChangesAsync();

        return CreatedAtAction("GetMessage", new { id = message.Id }, message);
    }

    [HttpPut("{id}/read")]
    public async Task<IActionResult> MarkAsRead(int id)
    {
        var message = await _context.ContactMessages.FindAsync(id);
        if (message == null)
        {
            return NotFound();
        }

        message.IsRead = true;
        await _context.SaveChangesAsync();

        return NoContent();
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteMessage(int id)
    {
        var message = await _context.ContactMessages.FindAsync(id);
        if (message == null)
        {
            return NotFound();
        }

        _context.ContactMessages.Remove(message);
        await _context.SaveChangesAsync();

        return NoContent();
    }
}
