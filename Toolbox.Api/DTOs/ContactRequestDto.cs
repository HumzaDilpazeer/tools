using System.ComponentModel.DataAnnotations;
namespace Toolbox.Api.DTOs;
public record ContactRequestDto([Required, MinLength(2)] string Name, [Required, EmailAddress] string Email, [Required, MinLength(10)] string Message);
