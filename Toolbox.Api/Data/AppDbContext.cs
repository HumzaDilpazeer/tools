using Microsoft.EntityFrameworkCore;
using Toolbox.Api.Models;
namespace Toolbox.Api.Data;
public class AppDbContext(DbContextOptions<AppDbContext> options) : DbContext(options)
{
    public DbSet<User> Users => Set<User>(); public DbSet<Tool> Tools => Set<Tool>(); public DbSet<ToolCategory> ToolCategories => Set<ToolCategory>();
    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<User>().HasIndex(u => u.Email).IsUnique(); modelBuilder.Entity<Tool>().HasIndex(t => t.Slug).IsUnique(); modelBuilder.Entity<ToolCategory>().HasIndex(c => c.Slug).IsUnique();
        modelBuilder.Entity<ToolCategory>().HasData(new ToolCategory { Id = 1, Name = "Converters", Slug = "converters" }, new ToolCategory { Id = 2, Name = "Text Tools", Slug = "text-tools" }, new ToolCategory { Id = 3, Name = "Developer Tools", Slug = "developer-tools" }, new ToolCategory { Id = 4, Name = "Image Tools", Slug = "image-tools" }, new ToolCategory { Id = 5, Name = "Calculators", Slug = "calculators" });
        modelBuilder.Entity<Tool>().HasData(
            new Tool { Id = 1, Title = "Word Counter", Slug = "word-counter", ToolCategoryId = 2, Description = "Count words, characters, sentences, and paragraphs.", Mode = "frontend" },
            new Tool { Id = 2, Title = "JSON Formatter", Slug = "json-formatter", ToolCategoryId = 3, Description = "Format and validate JSON data.", Mode = "frontend" },
            new Tool { Id = 3, Title = "Base64 Converter", Slug = "base64-converter", ToolCategoryId = 3, Description = "Encode and decode Base64 strings.", Mode = "frontend" },
            new Tool { Id = 4, Title = "Password Generator", Slug = "password-generator", ToolCategoryId = 3, Description = "Generate strong and secure passwords.", Mode = "frontend" },
            new Tool { Id = 5, Title = "Case Converter", Slug = "case-converter", ToolCategoryId = 2, Description = "Convert text to uppercase, lowercase, title case, and more.", Mode = "frontend" },
            new Tool { Id = 6, Title = "Character Counter", Slug = "character-counter", ToolCategoryId = 2, Description = "Analyze characters, spaces, lines, and reading time.", Mode = "frontend" },
            new Tool { Id = 7, Title = "JSON Validator", Slug = "json-validator", ToolCategoryId = 3, Description = "Validate JSON and find parse errors quickly.", Mode = "frontend" },
            new Tool { Id = 8, Title = "URL Encoder / Decoder", Slug = "url-encoder-decoder", ToolCategoryId = 1, Description = "Encode and decode URL-safe text values.", Mode = "frontend" },
            new Tool { Id = 9, Title = "Image to PDF", Slug = "image-to-pdf", ToolCategoryId = 4, Description = "Convert uploaded images into a downloadable PDF.", Mode = "backend" },
            new Tool { Id = 10, Title = "Image Compressor", Slug = "image-compressor", ToolCategoryId = 4, Description = "Compress uploaded images on the backend.", Mode = "backend" });
    }
}
