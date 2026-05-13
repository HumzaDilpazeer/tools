namespace Toolbox.Api.Models;
public class ToolCategory { public int Id { get; set; } public string Name { get; set; } = string.Empty; public string Slug { get; set; } = string.Empty; public ICollection<Tool> Tools { get; set; } = new List<Tool>(); }
