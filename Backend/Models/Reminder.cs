using System.ComponentModel.DataAnnotations;

namespace Backend.Models
{
    public class Reminder
    {
        [Key]
        public int Id { get; set; }
        public int UserId { get; set; } // FK para saber de quién es

        // --- Datos Comunes ---
        public string Title { get; set; } = "";
        public string? Notes { get; set; }
        public DateTime Date { get; set; } // Guardaremos fecha y hora aquí juntas

        // --- El "Truco" para diferenciar ---
        // Aquí guardaremos "medication", "appointment" o "custom"
        public string Type { get; set; } = "custom"; 

        // --- Datos Específicos (Opcionales) ---
        // Solo se rellenan si es una cita o medicina
        public string? Location { get; set; } // Ej: "Hospital Central"
        public string? Dosage { get; set; }   // Ej: "500mg"

        // --- Relación con Usuario ---
        public User? User { get; set; }
    }
}