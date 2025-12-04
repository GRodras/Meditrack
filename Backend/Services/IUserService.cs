using Backend.Models;

public interface IUserService
{
    Task<User> GetUserByIdAsync(int id);
}
