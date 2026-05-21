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
    public class UsersController : ControllerBase
    {
        private readonly AppDbContext _context;
        public UsersController(AppDbContext context)
        {
            _context = context;
        }

        // GET: api/users/5 — Get user profile
        [HttpGet("{id}")]
        public async Task<IActionResult> GetProfile(int id)
        {
            var user = await _context.Users
                .Include(u => u.Pins)
                .Include(u => u.Followers)
                .Include(u => u.Following)
                .FirstOrDefaultAsync(u => u.Id == id);

            if (user == null)
                return NotFound("User not found.");

            return Ok(new
            {
                user.Id,
                user.Name,
                user.Bio,
                user.ProfileImage,
                TotalPins = user.Pins.Count,
                TotalFollowers = user.Followers.Count,
                TotalFollowing = user.Following.Count
            });
        }

        // GET: api/users/5/pins — Get all pins by a user
        [HttpGet("{id}/pins")]
        public async Task<IActionResult> GetUserPins(int id)
        {
            var pins = await _context.Pins
                .Include(p => p.Category)
                .Include(p => p.Likes)
                .Include(p => p.Comments)
                .Where(p => p.UserId == id)
                .OrderByDescending(p => p.CreatedAt)
                .Select(p => new
                {
                    p.Id,
                    p.Title,
                    p.ImageUrl,
                    p.Description,
                    CategoryName = p.Category.Name,
                    LikesCount = p.Likes.Count,
                    CommentsCount = p.Comments.Count,
                    p.CreatedAt
                })
                .ToListAsync();

            return Ok(pins);
        }

        // POST: api/users/follow/5 — Follow a user
        [HttpPost("follow/{followingId}")]
        [Authorize]
        public async Task<IActionResult> Follow(int followingId)
        {
            var followerId = int.Parse(
                User.FindFirstValue(ClaimTypes.NameIdentifier));

            if (followerId == followingId)
                return BadRequest("You cannot follow yourself.");

            var existing = await _context.Follows
                .FirstOrDefaultAsync(f =>
                    f.FollowerId == followerId &&
                    f.FollowingId == followingId);

            if (existing != null)
                return BadRequest("Already following.");

            _context.Follows.Add(new Follow
            {
                FollowerId = followerId,
                FollowingId = followingId,
                CreatedAt = DateTime.Now
            });

            await _context.SaveChangesAsync();
            return Ok("Followed successfully!");
        }

        // DELETE: api/users/unfollow/5 — Unfollow a user
        [HttpDelete("unfollow/{followingId}")]
        [Authorize]
        public async Task<IActionResult> Unfollow(int followingId)
        {
            var followerId = int.Parse(
                User.FindFirstValue(ClaimTypes.NameIdentifier));

            var follow = await _context.Follows
                .FirstOrDefaultAsync(f =>
                    f.FollowerId == followerId &&
                    f.FollowingId == followingId);

            if (follow == null)
                return NotFound("Not following this user.");

            _context.Follows.Remove(follow);
            await _context.SaveChangesAsync();
            return Ok("Unfollowed successfully!");
        }

        // GET: api/users/follow/check/5 — Check if following
        [HttpGet("follow/check/{followingId}")]
        [Authorize]
        public async Task<IActionResult> CheckFollow(int followingId)
        {
            var followerId = int.Parse(
                User.FindFirstValue(ClaimTypes.NameIdentifier));

            var isFollowing = await _context.Follows
                .AnyAsync(f =>
                    f.FollowerId == followerId &&
                    f.FollowingId == followingId);

            return Ok(new { isFollowing });
        }

        // PUT: api/users/profile — Update own profile
        [HttpPut("profile")]
        [Authorize]
        public async Task<IActionResult> UpdateProfile(
            [FromBody] UpdateProfileDto dto)
        {
            var userId = int.Parse(
                User.FindFirstValue(ClaimTypes.NameIdentifier));

            var user = await _context.Users.FindAsync(userId);
            if (user == null)
                return NotFound();

            user.Name = dto.Name ?? user.Name;
            user.Bio = dto.Bio ?? user.Bio;
            user.ProfileImage = dto.ProfileImage ?? user.ProfileImage;

            await _context.SaveChangesAsync();
            return Ok("Profile updated!");
        }
    }

    // DTO for updating profile
    public class UpdateProfileDto
    {
        public string Name { get; set; }
        public string Bio { get; set; }
        public string ProfileImage { get; set; }
    }
}