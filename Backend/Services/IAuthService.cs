using Backend.Models;
using Backend.Dtos;

namespace Backend.Services
{
    public interface IAuthService
    {
        string GenerateJwtToken(User user);
        UserDto ToUserDto(User user);
    }
}
