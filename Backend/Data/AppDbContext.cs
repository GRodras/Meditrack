using Microsoft.EntityFrameworkCore;
using Backend.Models;

namespace Backend.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options)
            : base(options)
        {
        }

        // --- TABLAS PRINCIPALES ---
        public DbSet<User> Users { get; set; }
        
        // ¡Esta es la ÚNICA tabla que usaremos para todo!
        public DbSet<Reminder> Reminders { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            // Relación: Un Usuario tiene muchos Recordatorios
            // Si se borra el usuario, se borran sus recordatorios (Cascade)
            modelBuilder.Entity<User>()
                .HasMany(u => u.Reminders)
                .WithOne(r => r.User)       // Asegúrate de que en Reminder.cs tengas 'public User? User { get; set; }'
                .HasForeignKey(r => r.UserId)
                .OnDelete(DeleteBehavior.Cascade);
        }
    }
}