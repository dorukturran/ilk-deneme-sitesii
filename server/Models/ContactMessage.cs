using System.ComponentModel.DataAnnotations;

namespace Doesta.Backend.Models;

public class ContactMessage
{
    [Key]
    public int Id { get; set; }

    [Required]
    public string Name { get; set; } = string.Empty;

    [Required, EmailAddress]
    public string Email { get; set; } = string.Empty;

    public string Subject { get; set; } = string.Empty;

    [Required]
    public string Message { get; set; } = string.Empty;

    public bool IsRead { get; set; } = false;

    public DateTime SentDate { get; set; } = DateTime.UtcNow;
}
