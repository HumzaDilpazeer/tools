using System.Security.Claims;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Toolbox.Api.Data;
using Toolbox.Api.DTOs;
namespace Toolbox.Api.Controllers;
[ApiController, Authorize, Route("api/[controller]")]
public class UserController(AppDbContext dbContext) : ControllerBase
{
    [HttpGet("profile")]
    public async Task<ActionResult<UserProfileDto>> Profile()
    {
        var userId = int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);
        var user = await dbContext.Users.AsNoTracking().SingleOrDefaultAsync(u => u.Id == userId);
        return user is null ? NotFound(new { message = "User not found." }) : Ok(new UserProfileDto(user.Id, user.FullName, user.Email, user.CreatedAtUtc));
    }
}
