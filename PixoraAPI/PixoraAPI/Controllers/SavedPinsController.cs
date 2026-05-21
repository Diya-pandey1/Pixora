using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using PixoraAPI.Controllers;
using PixoraAPI.Data;
using PixoraAPI.DTOs;
using PixoraAPI.Models;
using System.Security.Claims;

namespace PixoraAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize]
    public class SavedPinsController : ControllerBase
    {
        private readonly AppDbContext _context;
        public SavedPinsController(AppDbContext context)
        {
            _context = context;
        }

        // GET: api/savedpins — Get all saved pins of logged in user
        [HttpGet]
        public async Task<IActionResult> GetSaved()
        {
            var userId = int.Parse(
                User.FindFirstValue(ClaimTypes.NameIdentifier));

            var saved = await _context.SavedPins
                .Include(s => s.Pin)
                    .ThenInclude(p => p.User)
                .Include(s => s.Pin)
                    .ThenInclude(p => p.Category)
                .Include(s => s.Pin)
                    .ThenInclude(p => p.Likes)
                .Include(s => s.Pin)
                    .ThenInclude(p => p.Comments)
                .Where(s => s.UserId == userId)
                .OrderByDescending(s => s.SavedAt)
                .Select(s => new PinResponseDto
                {
                    Id = s.Pin.Id,
                    Title = s.Pin.Title,
                    Description = s.Pin.Description,
                    ImageUrl = s.Pin.ImageUrl,
                    CategoryName = s.Pin.Category.Name,
                    UserName = s.Pin.User.Name,
                    UserProfileImage = s.Pin.User.ProfileImage,
                    UserId = s.Pin.UserId,
                    LikesCount = s.Pin.Likes.Count,
                    CommentsCount = s.Pin.Comments.Count,
                    CreatedAt = s.Pin.CreatedAt
                })
                .ToListAsync();

            return Ok(saved);
        }

        // POST: api/savedpins/5 — Save a pin
        [HttpPost("{pinId}")]
        public async Task<IActionResult> Save(int pinId)
        {
            var userId = int.Parse(
                User.FindFirstValue(ClaimTypes.NameIdentifier));

            var existing = await _context.SavedPins
                .FirstOrDefaultAsync(s =>
                    s.UserId == userId && s.PinId == pinId);

            if (existing != null)
                return BadRequest("Already saved.");

            _context.SavedPins.Add(new SavedPin
            {
                UserId = userId,
                PinId = pinId,
                SavedAt = DateTime.Now
            });

            await _context.SaveChangesAsync();
            return Ok("Pin saved!");
        }

        // GET: api/savedpins/check/5 — Check if user saved a pin
        [HttpGet("check/{pinId}")]
        public async Task<IActionResult> CheckSaved(int pinId)
        {
            var userId = int.Parse(
                User.FindFirstValue(ClaimTypes.NameIdentifier));

            var saved = await _context.SavedPins
                .AnyAsync(s => s.UserId == userId && s.PinId == pinId);

            return Ok(new { saved });
        }

        // DELETE: api/savedpins/5 — Unsave a pin
        [HttpDelete("{pinId}")]
        public async Task<IActionResult> Unsave(int pinId)
        {
            var userId = int.Parse(
                User.FindFirstValue(ClaimTypes.NameIdentifier));

            var saved = await _context.SavedPins
                .FirstOrDefaultAsync(s =>
                    s.UserId == userId && s.PinId == pinId);

            if (saved == null)
                return NotFound("Saved pin not found.");

            _context.SavedPins.Remove(saved);
            await _context.SaveChangesAsync();
            return Ok("Pin unsaved!");
        }
    }
}
