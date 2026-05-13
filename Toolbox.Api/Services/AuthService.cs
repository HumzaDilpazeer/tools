using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Toolbox.Api.Data;
using Toolbox.Api.DTOs;
using Toolbox.Api.Models;
namespace Toolbox.Api.Services;
public class AuthService(AppDbContext dbContext, JwtService jwtService, PasswordHasher<User> passwordHasher)
{
    public async Task<AuthResponseDto> RegisterAsync(RegisterRequestDto request)
    {
        var normalizedEmail = request.Email.Trim().ToLowerInvariant();
        if (await dbContext.Users.AnyAsync(u => u.Email == normalizedEmail)) throw new InvalidOperationException("Email is already registered.");
        var user = new User { FullName = request.FullName.Trim(), Email = normalizedEmail };
        user.PasswordHash = passwordHasher.HashPassword(user, request.Password);
        dbContext.Users.Add(user); await dbContext.SaveChangesAsync();
        return ToAuthResponse(user);
    }
    public async Task<AuthResponseDto> LoginAsync(LoginRequestDto request)
    {
        var normalizedEmail = request.Email.Trim().ToLowerInvariant();
        var user = await dbContext.Users.SingleOrDefaultAsync(u => u.Email == normalizedEmail) ?? throw new UnauthorizedAccessException("Invalid email or password.");
        var result = passwordHasher.VerifyHashedPassword(user, user.PasswordHash, request.Password);
        if (result == PasswordVerificationResult.Failed) throw new UnauthorizedAccessException("Invalid email or password.");
        return ToAuthResponse(user);
    }
    private AuthResponseDto ToAuthResponse(User user) => new(jwtService.GenerateToken(user), new UserProfileDto(user.Id, user.FullName, user.Email, user.CreatedAtUtc));
}
