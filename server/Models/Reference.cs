using System.ComponentModel.DataAnnotations;

namespace Doesta.Backend.Models;

public class Reference
{
    [Key]
    public int Id { get; set; }

    [Required]
    public string Name { get; set; } = string.Empty;

    public string LogoUrl { get; set; } = string.Empty;

    public int Order { get; set; }

    public bool IsActive { get; set; } = true;
}
