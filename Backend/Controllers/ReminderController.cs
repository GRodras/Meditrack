using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;
using Backend.Dtos;
using Backend.Services;

namespace Backend.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    [Authorize]
    public class ReminderController : ControllerBase
    {
        private readonly IReminderService _reminderService;

        // Inyectamos el SERVICIO, NO el DbContext
        public ReminderController(IReminderService reminderService)
        {
            _reminderService = reminderService;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<ReminderDto>>> GetReminders()
        {
            // Obtenemos el ID del usuario del Token
            var userId = int.Parse(User.FindFirst(ClaimTypes.NameIdentifier)?.Value ?? "0");
            
            var reminders = await _reminderService.GetUserRemindersAsync(userId);
            return Ok(reminders);
        }

        [HttpPost]
        public async Task<ActionResult<ReminderDto>> CreateReminder(ReminderCreateDto dto)
        {
            try 
            {
                var userId = int.Parse(User.FindFirst(ClaimTypes.NameIdentifier)?.Value ?? "0");
                
                var createdReminder = await _reminderService.CreateReminderAsync(userId, dto);
                
                // Retornamos 201 Created
                return CreatedAtAction(nameof(GetReminders), new { id = createdReminder.Id }, createdReminder);
            }
            catch (ArgumentException ex)
            {
                return BadRequest(ex.Message); // Por si falla la fecha
            }
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteReminder(int id)
        {
            var userId = int.Parse(User.FindFirst(ClaimTypes.NameIdentifier)?.Value ?? "0");
            
            var deleted = await _reminderService.DeleteReminderAsync(userId, id);

            if (!deleted) return NotFound();

            return NoContent();
        }
    }
}