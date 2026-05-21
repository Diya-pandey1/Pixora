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
    [Authorize]
    public class LikesController : ControllerBase
    {
        private readonly AppDbContext _context;
        public LikesController(AppDbContext context)
        {
            _context = context;
        }

        // POST: api/likes/5 — Like a pin
        [HttpPost("{pinId}")]
        public async Task<IActionResult> Like(int pinId)
        {
            var userId = int.Parse(
                User.FindFirstValue(ClaimTypes.NameIdentifier));

            // Check if already liked
            var existing = await _context.Likes
                .FirstOrDefaultAsync(l =>
                    l.UserId == userId && l.PinId == pinId);

            if (existing != null)
                return BadRequest("Already liked.");

            _context.Likes.Add(new Like
            {
                UserId = userId,
                PinId = pinId
            });

            await _context.SaveChangesAsync();
            return Ok("Pin liked!");
        }

        // DELETE: api/likes/5 — Unlike a pin
        [HttpDelete("{pinId}")]
        public async Task<IActionResult> Unlike(int pinId)
        {
            var userId = int.Parse(
                User.FindFirstValue(ClaimTypes.NameIdentifier));

            var like = await _context.Likes
                .FirstOrDefaultAsync(l =>
                    l.UserId == userId && l.PinId == pinId);

            if (like == null)
                return NotFound("Like not found.");

            _context.Likes.Remove(like);
            await _context.SaveChangesAsync();
            return Ok("Pin unliked!");
        }

        // GET: api/likes/check/5 — Check if user liked a pin
        [HttpGet("check/{pinId}")]
        public async Task<IActionResult> CheckLike(int pinId)
        {
            var userId = int.Parse(
                User.FindFirstValue(ClaimTypes.NameIdentifier));

            var liked = await _context.Likes
                .AnyAsync(l => l.UserId == userId && l.PinId == pinId);

            return Ok(new { liked });
        }
    }
}