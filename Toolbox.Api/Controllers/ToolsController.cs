using Microsoft.AspNetCore.Mvc;
using Toolbox.Api.DTOs;
using Toolbox.Api.Services;
namespace Toolbox.Api.Controllers;
[ApiController, Route("api/[controller]")]
public class ToolsController(ToolService toolService) : ControllerBase
{
    [HttpGet] public async Task<ActionResult<IReadOnlyList<ToolDto>>> GetTools() => Ok(await toolService.GetToolsAsync());
    [HttpGet("{slug}")] public async Task<ActionResult<ToolDto>> GetTool(string slug) { var tool = await toolService.GetToolBySlugAsync(slug); return tool is null ? NotFound(new { message = "Tool not found." }) : Ok(tool); }
}
