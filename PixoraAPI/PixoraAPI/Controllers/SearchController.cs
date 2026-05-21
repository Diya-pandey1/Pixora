using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using PixoraAPI.Controllers;
using PixoraAPI.Data;
using PixoraAPI.DTOs;

namespace PixoraAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class SearchController : ControllerBase
    {
        private readonly AppDbContext _context;
        public SearchController(AppDbContext context)
        {
            _context = context;
        }

        // GET: api/search?q=nature — Search pins & users
        [HttpGet]
        public async Task<IActionResult> Search([FromQuery] string q)
        {
            if (string.IsNullOrEmpty(q))
                return BadRequest("Search query is empty.");

            // Search pins
            var pins = await _context.Pins
                .Include(p => p.User)
                .Include(p => p.Category)
                .Include(p => p.Likes)
                .Include(p => p.Comments)
                .Where(p => p.Title.Contains(q) ||
                            p.Description.Contains(q) ||
                            p.Category.Name.Contains(q))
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

            // Search users
            var users = await _context.Users
                .Where(u => u.Name.Contains(q))
                .Select(u => new
                {
                    u.Id,
                    u.Name,
                    u.ProfileImage,
                    u.Bio
                })
                .ToListAsync();

            return Ok(new { pins, users });
        }

        // GET: api/search/categories — Get all categories
        [HttpGet("categories")]
        public async Task<IActionResult> GetCategories()
        {
            var categories = await _context.Categories
                .Select(c => new { c.Id, c.Name })
                .ToListAsync();

            return Ok(categories);
        }
    }
}
