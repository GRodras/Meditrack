using System.ComponentModel.DataAnnotations;

namespace Backend.Dtos
{
    public class ReminderCreateDto
    {
        [Required]
        public string Title { get; set; } = string.Empty;

        [Required]
        public string Date { get; set; } = string.Empty; // Recibe "2023-12-01"

        [Required]
        public string Time { get; set; } = string.Empty; // Recibe "14:30"

        public string? Notes { get; set; }
    }
}