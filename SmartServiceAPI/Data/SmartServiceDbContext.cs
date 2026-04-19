using Microsoft.EntityFrameworkCore;
using SmartServiceAPI.Models;

namespace SmartServiceAPI.Data
{
    public class SmartServiceDbContext : DbContext
    {
        public SmartServiceDbContext(DbContextOptions<SmartServiceDbContext> options)
            : base(options)
        {
        }

        public DbSet<User> Users { get; set; }

        public DbSet<Service> Services { get; set; }

        public DbSet<Booking> Bookings { get; set; }

        public DbSet<Provider> Providers { get; set; }
        public DbSet<Feedback> Feedbacks { get; set; }
    }
}