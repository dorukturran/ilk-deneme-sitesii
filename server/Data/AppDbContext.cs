using Microsoft.EntityFrameworkCore;
using Doesta.Backend.Models;

namespace Doesta.Backend.Data;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

    public DbSet<Project> Projects { get; set; }
    public DbSet<BlogPost> BlogPosts { get; set; }
    public DbSet<Service> Services { get; set; }
    public DbSet<ContactMessage> ContactMessages { get; set; }
    public DbSet<Reference> References { get; set; }
    public DbSet<Partner> Partners { get; set; }
    public DbSet<CorporateSolution> CorporateSolutions { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);
        // Additional configuration if needed
    }
}
