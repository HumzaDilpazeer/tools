using Microsoft.EntityFrameworkCore;
using Toolbox.Api.Data;
using Toolbox.Api.DTOs;
namespace Toolbox.Api.Services;
public class ToolService(AppDbContext dbContext)
{
    public async Task<IReadOnlyList<ToolDto>> GetToolsAsync() => await dbContext.Tools.AsNoTracking().Include(t => t.Category).OrderBy(t => t.Title).Select(t => new ToolDto(t.Id, t.Title, t.Slug, t.Category!.Name, t.Description, t.Mode)).ToListAsync();
    public async Task<ToolDto?> GetToolBySlugAsync(string slug) => await dbContext.Tools.AsNoTracking().Include(t => t.Category).Where(t => t.Slug == slug).Select(t => new ToolDto(t.Id, t.Title, t.Slug, t.Category!.Name, t.Description, t.Mode)).SingleOrDefaultAsync();
}
