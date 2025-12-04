using Backend.Data;
using Backend.Dtos;
using Backend.Models;
using Microsoft.EntityFrameworkCore;

namespace Backend.Services
{
    public class ReminderService : IReminderService
    {
        private readonly AppDbContext _context;

        public ReminderService(AppDbContext context)
        {
            _context = context;
        }

        // ---------------- OBTENER (Lectura) ----------------
        public async Task<IEnumerable<ReminderDto>> GetUserRemindersAsync(int userId)
        {
            var reminders = await _context.Reminders
                .Where(r => r.UserId == userId)
                .OrderBy(r => r.Date) // Es bueno ordenar por fecha
                .ToListAsync();

            // Hacemos el mapeo AQUÍ, en memoria, después de traer los datos
            return reminders.Select(r => new ReminderDto
            {
                Id = r.Id,
                Title = r.Title,
                Notes = r.Notes,
                
                // CORRECCIÓN 1: Convertir DateTime a String para el Frontend
                Date = r.Date.ToString("yyyy-MM-dd"), 
                
                // CORRECCIÓN 2: Extraer la hora también como String
                Time = r.Date.ToString("HH:mm"),
                
                Type = r.Type
            });
        }

        // ---------------- CREAR (Escritura) ----------------
        public async Task<ReminderDto> CreateReminderAsync(int userId, ReminderCreateDto dto)
        {
            // CORRECCIÓN 3: Combinar los dos Strings (Date y Time) en un DateTime
            if (!DateTime.TryParse($"{dto.Date} {dto.Time}", out DateTime combinedDate))
            {
                // Si la fecha es inválida, podrías lanzar una excepción o manejarlo
                throw new ArgumentException("Formato de fecha u hora inválido");
            }

            var reminder = new Reminder
            {
                Title = dto.Title,
                Notes = dto.Notes,
                UserId = userId,
                Type = "custom", 
                
                // Asignamos el DateTime combinado
                Date = combinedDate 
            };

            _context.Reminders.Add(reminder);
            await _context.SaveChangesAsync();

            // Devolvemos el DTO resultante
            return new ReminderDto
            {
                Id = reminder.Id,
                Title = reminder.Title,
                Notes = reminder.Notes,
                Type = reminder.Type,
                
                // CORRECCIÓN 4: Convertir de vuelta a String para la respuesta
                Date = reminder.Date.ToString("yyyy-MM-dd"),
                Time = reminder.Date.ToString("HH:mm")
            };
        }

        // ---------------- ELIMINAR ----------------
        public async Task<bool> DeleteReminderAsync(int userId, int reminderId)
        {
            var reminder = await _context.Reminders
                .FirstOrDefaultAsync(r => r.Id == reminderId && r.UserId == userId);

            if (reminder == null)
                return false;

            _context.Reminders.Remove(reminder);
            await _context.SaveChangesAsync();
            return true;
        }
    }
}