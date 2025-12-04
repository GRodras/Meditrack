using System.IdentityModel.Tokens.Jwt;
using System.Linq;
using System.Security.Claims;
using System.Threading.Tasks;
using Backend.Data;
using Backend.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace Backend.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize]
    public class UserController : ControllerBase
    {
        private readonly AppDbContext _db;
        private readonly IAuthService _authService;

        public UserController(AppDbContext db, IAuthService authService)
        {
            _db = db;
            _authService = authService;
        }

        [HttpGet("me")]
        public async Task<IActionResult> Me()
        {
            var sub = User.FindFirstValue(ClaimTypes.NameIdentifier) ?? User.FindFirstValue(JwtRegisteredClaimNames.Sub);
            if (string.IsNullOrEmpty(sub)) return Unauthorized();

            if (!int.TryParse(sub, out var userId)) return Unauthorized();

            var user = await _db.Users.AsNoTracking().SingleOrDefaultAsync(u => u.Id == userId);
            if (user == null) return NotFound();

            return Ok(_authService.ToUserDto(user));
        }
    }
}
