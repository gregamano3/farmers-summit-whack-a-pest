using Microsoft.EntityFrameworkCore;
using WhackAPest.Api.Entities;

namespace WhackAPest.Api.Data;

public class AppDbContext(DbContextOptions<AppDbContext> options) : DbContext(options)
{
    public DbSet<Player> Players => Set<Player>();
    public DbSet<GameScore> GameScores => Set<GameScore>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Player>(e =>
        {
            e.HasKey(p => p.Id);
            e.Property(p => p.DisplayName).HasMaxLength(50).IsRequired();
            e.Property(p => p.FarmName).HasMaxLength(80);
        });

        modelBuilder.Entity<GameScore>(e =>
        {
            e.HasKey(s => s.Id);
            e.HasIndex(s => s.Score);
            e.HasIndex(s => s.PlayerId);
            e.HasOne(s => s.Player)
                .WithMany(p => p.Scores)
                .HasForeignKey(s => s.PlayerId)
                .OnDelete(DeleteBehavior.Cascade);
        });
    }
}
