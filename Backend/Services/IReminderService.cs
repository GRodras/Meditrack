using Backend.Dtos;

namespace Backend.Services
{
    public interface IReminderService
    {
        Task<IEnumerable<ReminderDto>> GetUserRemindersAsync(int userId);
        Task<ReminderDto> CreateReminderAsync(int userId, ReminderCreateDto dto);
        Task<bool> DeleteReminderAsync(int userId, int reminderId);
    }
}