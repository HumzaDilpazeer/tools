using System.Net;
namespace Toolbox.Api.Middleware;
public class ExceptionHandlingMiddleware(RequestDelegate next, ILogger<ExceptionHandlingMiddleware> logger)
{
    public async Task InvokeAsync(HttpContext context)
    {
        try { await next(context); }
        catch (UnauthorizedAccessException ex) { await WriteError(context, HttpStatusCode.Unauthorized, ex.Message); }
        catch (InvalidOperationException ex) { await WriteError(context, HttpStatusCode.BadRequest, ex.Message); }
        catch (Exception ex) { logger.LogError(ex, "Unhandled API error"); await WriteError(context, HttpStatusCode.InternalServerError, "An unexpected error occurred."); }
    }
    private static async Task WriteError(HttpContext context, HttpStatusCode statusCode, string message) { context.Response.StatusCode = (int)statusCode; context.Response.ContentType = "application/json"; await context.Response.WriteAsJsonAsync(new { message }); }
}
