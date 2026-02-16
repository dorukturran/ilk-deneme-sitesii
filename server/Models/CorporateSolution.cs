using System.ComponentModel.DataAnnotations;

namespace Doesta.Backend.Models;

public class CorporateSolution
{
    [Key]
    public int Id { get; set; }

    [Required]
    public string Title { get; set; } = string.Empty;

    public string Description { get; set; } = string.Empty;

    public string? LinkUrl { get; set; }
    
    public string? IconName { get; set; }

    public int Order { get; set; }

    public bool IsActive { get; set; } = true;
}
