using System.ComponentModel.DataAnnotations;
namespace Toolbox.Api.DTOs;
public record RegisterRequestDto([Required, MinLength(2)] string FullName, [Required, EmailAddress] string Email, [Required, MinLength(8)] string Password);
