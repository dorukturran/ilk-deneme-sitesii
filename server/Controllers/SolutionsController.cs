using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Doesta.Backend.Data;
using Doesta.Backend.Models;

namespace Doesta.Backend.Controllers;

[Route("api/[controller]")]
[ApiController]
public class SolutionsController : ControllerBase
{
    private readonly AppDbContext _context;

    public SolutionsController(AppDbContext context)
    {
        _context = context;
    }

    [HttpGet]
    public async Task<ActionResult<IEnumerable<CorporateSolution>>> GetSolutions()
    {
        return await _context.CorporateSolutions.Where(s => s.IsActive).OrderBy(s => s.Order).ToListAsync();
    }

    [HttpGet("admin")]
    public async Task<ActionResult<IEnumerable<CorporateSolution>>> GetAllSolutions()
    {
        return await _context.CorporateSolutions.OrderBy(s => s.Order).ToListAsync();
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<CorporateSolution>> GetSolution(int id)
    {
        var solution = await _context.CorporateSolutions.FindAsync(id);

        if (solution == null)
        {
            return NotFound();
        }

        return solution;
    }

    [HttpPost]
    public async Task<ActionResult<CorporateSolution>> PostSolution(CorporateSolution solution)
    {
        _context.CorporateSolutions.Add(solution);
        await _context.SaveChangesAsync();

        return CreatedAtAction("GetSolution", new { id = solution.Id }, solution);
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> PutSolution(int id, CorporateSolution solution)
    {
        if (id != solution.Id)
        {
            return BadRequest();
        }

        _context.Entry(solution).State = EntityState.Modified;

        try
        {
            await _context.SaveChangesAsync();
        }
        catch (DbUpdateConcurrencyException)
        {
            if (!SolutionExists(id))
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
    public async Task<IActionResult> DeleteSolution(int id)
    {
        var solution = await _context.CorporateSolutions.FindAsync(id);
        if (solution == null)
        {
            return NotFound();
        }

        _context.CorporateSolutions.Remove(solution);
        await _context.SaveChangesAsync();

        return NoContent();
    }

    private bool SolutionExists(int id)
    {
        return _context.CorporateSolutions.Any(e => e.Id == id);
    }
}
