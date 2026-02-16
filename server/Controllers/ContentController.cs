using Microsoft.AspNetCore.Mvc;
using Doesta.Backend.Models;
using System.Text.Json;

namespace Doesta.Backend.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ContentController : ControllerBase
{
    private readonly string _filePath;

    public ContentController(IWebHostEnvironment env)
    {
        _filePath = Path.Combine(env.ContentRootPath, "content.json");
    }

    [HttpGet]
    public IActionResult GetContent()
    {
        if (!System.IO.File.Exists(_filePath))
        {
            var defaultContent = new HeroContent();
            SaveContentToFile(defaultContent);
            return Ok(defaultContent);
        }

        try 
        {
            var json = System.IO.File.ReadAllText(_filePath);
            var content = JsonSerializer.Deserialize<HeroContent>(json, new JsonSerializerOptions { PropertyNameCaseInsensitive = true });
            return Ok(content);
        }
        catch (Exception ex)
        {
            // If JSON is corrupted, return default and log/reset
            var defaultContent = new HeroContent();
            return Ok(defaultContent);
        }
    }

    [HttpPost]
    public IActionResult UpdateContent([FromBody] HeroContent content)
    {
        SaveContentToFile(content);
        return Ok(content);
    }

    private void SaveContentToFile(HeroContent content)
    {
        var json = JsonSerializer.Serialize(content, new JsonSerializerOptions { WriteIndented = true });
        System.IO.File.WriteAllText(_filePath, json);
    }
}
