namespace Toolbox.Api.Models;
public class Tool { public int Id { get; set; } public string Title { get; set; } = string.Empty; public string Slug { get; set; } = string.Empty; public string Description { get; set; } = string.Empty; public string Mode { get; set; } = "frontend"; public int ToolCategoryId { get; set; } public ToolCategory? Category { get; set; } }
