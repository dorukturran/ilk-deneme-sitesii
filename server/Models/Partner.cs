using System.ComponentModel.DataAnnotations;

namespace Doesta.Backend.Models;

public class Partner
{
    [Key]
    public int Id { get; set; }

    [Required]
    public string Name { get; set; } = string.Empty;

    public string LogoUrl { get; set; } = string.Empty;
    
    public string? WebsiteUrl { get; set; }

    public int Order { get; set; }

    public bool IsActive { get; set; } = true;
}
