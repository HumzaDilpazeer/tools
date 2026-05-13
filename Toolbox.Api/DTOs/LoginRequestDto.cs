using System.ComponentModel.DataAnnotations;
namespace Toolbox.Api.DTOs;
public record LoginRequestDto([Required, EmailAddress] string Email, [Required] string Password);
