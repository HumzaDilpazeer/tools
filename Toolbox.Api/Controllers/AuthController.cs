using Microsoft.AspNetCore.Mvc;
using Toolbox.Api.DTOs;
using Toolbox.Api.Services;
namespace Toolbox.Api.Controllers;
[ApiController, Route("api/[controller]")]
public class AuthController(AuthService authService) : ControllerBase
{
    [HttpPost("register")] public async Task<ActionResult<AuthResponseDto>> Register(RegisterRequestDto request) => Ok(await authService.RegisterAsync(request));
    [HttpPost("login")] public async Task<ActionResult<AuthResponseDto>> Login(LoginRequestDto request) => Ok(await authService.LoginAsync(request));
}
