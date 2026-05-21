using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using PixoraAPI.Data;
using PixoraAPI.Models;
using System.Security.Claims;

namespace PixoraAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class CommentsController : ControllerBase
    {
        private readonly AppDbContext _context;
        public CommentsController(AppDbContext context)
        {
            _context = context;
        }

        // GET: api/comments/pin/5 — Get all comments for a pin
        [HttpGet("pin/{pinId}")]
        public async Task<IActionResult> GetByPin(int pinId)
        {
            var comments = await _context.Comments
                .Include(c => c.User)
                .Where(c => c.PinId == pinId)
                .OrderByDescending(c => c.CreatedAt)
                .Select(c => new
                {
                    c.Id,
                    c.Text,
                    c.CreatedAt,
                    UserName = c.User.Name,
                    UserProfileImage = c.User.ProfileImage
                })
                .ToListAsync();

            return Ok(comments);
        }

        // POST: api/comments/pin/5 — Add a comment
        [HttpPost("pin/{pinId}")]
        [Authorize]
        public async Task<IActionResult> AddComment(
            int pinId, [FromBody] string text)
        {
            var userId = int.Parse(
                User.FindFirstValue(ClaimTypes.NameIdentifier));

            var comment = new Comment
            {
                Text = text,
                PinId = pinId,
                UserId = userId,
                CreatedAt = DateTime.Now
            };

            _context.Comments.Add(comment);
            await _context.SaveChangesAsync();
            return Ok("Comment added!");
        }

        // DELETE: api/comments/5 — Delete a comment
        [HttpDelete("{id}")]
        [Authorize]
        public async Task<IActionResult> Delete(int id)
        {
            var userId = int.Parse(
                User.FindFirstValue(ClaimTypes.NameIdentifier));

            var comment = await _context.Comments.FindAsync(id);

            if (comment == null)
                return NotFound("Comment not found.");

            if (comment.UserId != userId)
                return Forbid();

            _context.Comments.Remove(comment);
            await _context.SaveChangesAsync();
            return Ok("Comment deleted.");
        }
    }
}