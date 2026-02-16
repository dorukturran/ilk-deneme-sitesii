using System.ComponentModel.DataAnnotations;

namespace Doesta.Backend.Models;

public class Project
{
    [Key]
    public int Id { get; set; }

    [Required]
    public string Title { get; set; } = string.Empty;

    public string Description { get; set; } = string.Empty;

    public string ImageUrl { get; set; } = string.Empty;
    
    public string Category { get; set; } = string.Empty;

    public string Tags { get; set; } = string.Empty; // Comma separated tags e.g. "Web, Mobile"

    public string? Link { get; set; }

    public string? Slug { get; set; }
}
