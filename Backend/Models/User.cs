using System.ComponentModel.DataAnnotations;

namespace Backend.Models
{
    public class User
    {
        [Key]
        public int Id { get; set; }

        public string Username { get; set; } = string.Empty;
        public string PasswordHash { get; set; } = string.Empty;

        // --- CAMPOS NECESARIOS (Faltaban estos) ---
        public string Name { get; set; } = string.Empty;
        public string Email { get; set; } = string.Empty;
        public DateTime CreatedAt { get; set; } = DateTime.Now;

        // --- RELACIONES ---
        // Única tabla unificada de recordatorios
        public List<Reminder> Reminders { get; set; } = new List<Reminder>();
    }
}