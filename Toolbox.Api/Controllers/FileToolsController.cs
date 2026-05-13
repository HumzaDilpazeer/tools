using Microsoft.AspNetCore.Mvc;
using Toolbox.Api.Services;
namespace Toolbox.Api.Controllers;
[ApiController, Route("api/file-tools")]
public class FileToolsController(FileToolService fileToolService) : ControllerBase
{
    [HttpPost("upload")]
    [RequestSizeLimit(10_485_760)]
    public async Task<IActionResult> Upload(IFormFile file) => Ok(await fileToolService.UploadAsync(file));

    [HttpPost("image-to-pdf")]
    [RequestSizeLimit(10_485_760)]
    public async Task<IActionResult> ImageToPdf(IFormFile file)
    {
        var bytes = await fileToolService.ConvertImageToPdfAsync(file);
        return File(bytes, "application/pdf", $"{Path.GetFileNameWithoutExtension(file.FileName)}.pdf");
    }

    [HttpPost("image-compress")]
    [RequestSizeLimit(10_485_760)]
    public async Task<IActionResult> CompressImage(IFormFile file)
    {
        var bytes = await fileToolService.CompressImageAsync(file);
        return File(bytes, "image/jpeg", $"compressed-{Path.GetFileNameWithoutExtension(file.FileName)}.jpg");
    }
}
