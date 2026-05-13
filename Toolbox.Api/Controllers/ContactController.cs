using Microsoft.AspNetCore.Mvc;
using Toolbox.Api.DTOs;
namespace Toolbox.Api.Controllers;
[ApiController, Route("api/[controller]")]
public class ContactController(ILogger<ContactController> logger) : ControllerBase
{
    [HttpPost]
    public IActionResult Submit(ContactRequestDto request)
    {
        logger.LogInformation("Contact request from {Email}: {Message}", request.Email, request.Message);
        return Accepted(new { message = "Contact request received." });
    }
}
