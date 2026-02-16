using System.ComponentModel.DataAnnotations;

namespace Doesta.Backend.Models;

public class Service
{
    [Key]
    public int Id { get; set; }

    [Required]
    public string Title { get; set; } = string.Empty;

    public string Description { get; set; } = string.Empty;

    public string IconName { get; set; } = string.Empty; // Lucide icon name

    public string? ImageUrl { get; set; }

    public string? TechStack { get; set; } // JSON or comma separated string for icons

    public string? Slug { get; set; } = string.Empty;
}
