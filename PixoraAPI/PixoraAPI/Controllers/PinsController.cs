using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using PixoraAPI.Data;
using PixoraAPI.DTOs;
using PixoraAPI.Models;
using System.Net.NetworkInformation;
using System.Security.Claims;

namespace PixoraAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class PinsController : ControllerBase
    {
        private readonly AppDbContext _context;

        public PinsController(AppDbContext context)
        {
            _context = context;
        }

        // GET: api/pins — Get all pins
        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var pins = await _context.Pins
                .Include(p => p.User)
                .Include(p => p.Category)
                .Include(p => p.Likes)
                .Include(p => p.Comments)
                .OrderByDescending(p => p.CreatedAt)
                .Select(p => new PinResponseDto
                {
                    Id = p.Id,
                    Title = p.Title,
                    Description = p.Description,
                    ImageUrl = p.ImageUrl,
                    CategoryName = p.Category.Name,
                    UserName = p.User.Name,
                    UserProfileImage = p.User.ProfileImage,
                    UserId = p.UserId,
                    LikesCount = p.Likes.Count,
                    CommentsCount = p.Comments.Count,
                    CreatedAt = p.CreatedAt
                })
                .ToListAsync();

            return Ok(pins);
        }

        // GET: api/pins/5 — Get single pin
        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(int id)
        {
            var pin = await _context.Pins
                .Include(p => p.User)
                .Include(p => p.Category)
                .Include(p => p.Likes)
                .Include(p => p.Comments)
                    .ThenInclude(c => c.User)
                .FirstOrDefaultAsync(p => p.Id == id);

            if (pin == null)
                return NotFound("Pin not found.");

            return Ok(new PinResponseDto
            {
                Id = pin.Id,
                Title = pin.Title,
                Description = pin.Description,
                ImageUrl = pin.ImageUrl,
                CategoryName = pin.Category?.Name,
                UserName = pin.User?.Name,
                UserProfileImage = pin.User?.ProfileImage,
                UserId = pin.UserId,
                LikesCount = pin.Likes.Count,
                CommentsCount = pin.Comments.Count,
                CreatedAt = pin.CreatedAt
            });
        }

        // GET: api/pins/category/5 — Get pins by category
        [HttpGet("category/{categoryId}")]
        public async Task<IActionResult> GetByCategory(int categoryId)
        {
            var pins = await _context.Pins
                .Include(p => p.User)
                .Include(p => p.Category)
                .Include(p => p.Likes)
                .Include(p => p.Comments)
                .Where(p => p.CategoryId == categoryId)
                .OrderByDescending(p => p.CreatedAt)
                .Select(p => new PinResponseDto
                {
                    Id = p.Id,
                    Title = p.Title,
                    Description = p.Description,
                    ImageUrl = p.ImageUrl,
                    CategoryName = p.Category.Name,
                    UserName = p.User.Name,
                    UserProfileImage = p.User.ProfileImage,
                    UserId = p.UserId,
                    LikesCount = p.Likes.Count,
                    CommentsCount = p.Comments.Count,
                    CreatedAt = p.CreatedAt
                })
                .ToListAsync();

            return Ok(pins);
        }

        // GET: api/pins/search?q=nature — Search pins
        [HttpGet("search")]
        public async Task<IActionResult> Search([FromQuery] string q)
        {
            var pins = await _context.Pins
                .Include(p => p.User)
                .Include(p => p.Category)
                .Include(p => p.Likes)
                .Include(p => p.Comments)
                .Where(p => p.Title.Contains(q) ||
                            p.Description.Contains(q))
                .OrderByDescending(p => p.CreatedAt)
                .Select(p => new PinResponseDto
                {
                    Id = p.Id,
                    Title = p.Title,
                    Description = p.Description,
                    ImageUrl = p.ImageUrl,
                    CategoryName = p.Category.Name,
                    UserName = p.User.Name,
                    UserProfileImage = p.User.ProfileImage,
                    UserId = p.UserId,
                    LikesCount = p.Likes.Count,
                    CommentsCount = p.Comments.Count,
                    CreatedAt = p.CreatedAt
                })
                .ToListAsync();

            return Ok(pins);
        }

        // POST: api/pins — Create a new pin
        [HttpPost]
        [Authorize]
        public async Task<IActionResult> Create(CreatePinDto dto)
        {
            // Get logged in user ID from token
            var userId = int.Parse(
                User.FindFirstValue(ClaimTypes.NameIdentifier));

            var pin = new Pin
            {
                Title = dto.Title,
                Description = dto.Description,
                ImageUrl = dto.ImageUrl,
                CategoryId = dto.CategoryId,
                UserId = userId,
                CreatedAt = DateTime.Now
            };

            _context.Pins.Add(pin);
            await _context.SaveChangesAsync();

            return Ok("Pin created successfully!");
        }

        // DELETE: api/pins/5 — Delete a pin
        [HttpDelete("{id}")]
        [Authorize]
        public async Task<IActionResult> Delete(int id)
        {
            var userId = int.Parse(
                User.FindFirstValue(ClaimTypes.NameIdentifier));

            var pin = await _context.Pins.FindAsync(id);

            if (pin == null)
                return NotFound("Pin not found.");

            // Only owner can delete
            if (pin.UserId != userId)
                return Forbid();

            _context.Pins.Remove(pin);
            await _context.SaveChangesAsync();

            return Ok("Pin deleted.");
        }
    }
}
