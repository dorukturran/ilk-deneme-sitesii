using System.ComponentModel.DataAnnotations;

namespace Doesta.Backend.Models;

public class BlogPost
{
    [Key]
    public int Id { get; set; }

    [Required]
    public string Title { get; set; } = string.Empty;

    public string Content { get; set; } = string.Empty; // HTML or Markdown

    public string Author { get; set; } = "Admin";

    public DateTime PublishedDate { get; set; } = DateTime.UtcNow;

    public string Tags { get; set; } = string.Empty;
    
    public string? ImageUrl { get; set; }

    public string Slug { get; set; } = string.Empty; // user-friendly-url
}
