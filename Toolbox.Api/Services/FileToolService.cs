using System.IO.Compression;
using SixLabors.ImageSharp;
using SixLabors.ImageSharp.Formats.Jpeg;
using SixLabors.ImageSharp.Processing;
namespace Toolbox.Api.Services;
public class FileToolService
{
    private static readonly string[] AllowedTypes = ["image/jpeg", "image/png", "image/webp"];
    public async Task<byte[]> CompressImageAsync(IFormFile file)
    {
        ValidateImage(file);
        await using var input = file.OpenReadStream();
        using var image = await Image.LoadAsync(input);
        image.Mutate(x => x.AutoOrient());
        await using var output = new MemoryStream();
        await image.SaveAsJpegAsync(output, new JpegEncoder { Quality = 65 });
        return output.ToArray();
    }
    public async Task<byte[]> ConvertImageToPdfAsync(IFormFile file)
    {
        var jpegBytes = await CompressImageAsync(file);
        var width = 595; var height = 842;
        return BuildSingleImagePdf(jpegBytes, width, height);
    }
    public async Task<object> UploadAsync(IFormFile file)
    {
        ValidateImage(file); await using var stream = file.OpenReadStream(); using var sha = System.Security.Cryptography.SHA256.Create(); var hash = Convert.ToHexString(await sha.ComputeHashAsync(stream)); return new { file.FileName, file.ContentType, file.Length, Sha256 = hash };
    }
    private static void ValidateImage(IFormFile file)
    {
        if (file.Length == 0) throw new InvalidOperationException("File is empty.");
        if (file.Length > 10 * 1024 * 1024) throw new InvalidOperationException("Maximum file size is 10 MB.");
        if (!AllowedTypes.Contains(file.ContentType)) throw new InvalidOperationException("Only JPEG, PNG, and WebP images are supported.");
    }
    private static byte[] BuildSingleImagePdf(byte[] jpegBytes, int pageWidth, int pageHeight)
    {
        using var output = new MemoryStream(); using var writer = new StreamWriter(output, new System.Text.UTF8Encoding(false), leaveOpen: true);
        var offsets = new List<long>(); void Obj(string body) { offsets.Add(output.Position); writer.Write(body); writer.Flush(); }
        writer.Write("%PDF-1.4\n"); writer.Flush();
        Obj("1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj\n");
        Obj($"2 0 obj << /Type /Pages /Kids [3 0 R] /Count 1 >> endobj\n");
        Obj($"3 0 obj << /Type /Page /Parent 2 0 R /MediaBox [0 0 {pageWidth} {pageHeight}] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >> endobj\n");
        offsets.Add(output.Position); writer.Write($"4 0 obj << /Type /XObject /Subtype /Image /Width {pageWidth} /Height {pageHeight} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length {jpegBytes.Length} >> stream\n"); writer.Flush(); output.Write(jpegBytes); writer.Write("\nendstream endobj\n"); writer.Flush();
        var content = $"q {pageWidth} 0 0 {pageHeight} 0 0 cm /Im0 Do Q";
        Obj($"5 0 obj << /Length {content.Length} >> stream\n{content}\nendstream endobj\n");
        var xref = output.Position; writer.Write($"xref\n0 6\n0000000000 65535 f \n"); foreach (var offset in offsets) writer.Write($"{offset:0000000000} 00000 n \n"); writer.Write($"trailer << /Size 6 /Root 1 0 R >>\nstartxref\n{xref}\n%%EOF"); writer.Flush(); return output.ToArray();
    }
}
