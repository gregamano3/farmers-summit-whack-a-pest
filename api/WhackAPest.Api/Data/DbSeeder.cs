using Microsoft.EntityFrameworkCore;
using WhackAPest.Api.Entities;

namespace WhackAPest.Api.Data;

public static class DbSeeder
{
    private static readonly string[] SeedDisplayNames =
    [
        "Farmer Rex",
        "Farmer Annie",
        "Farmer Silas",
        "Farmer Molly",
        "Farmer Pete",
        "Farmer Clara",
    ];

    /// <summary>
    /// One-time cleanup of legacy demo players from earlier builds.
    /// </summary>
    public static async Task PurgeLegacySeedPlayersAsync(AppDbContext db)
    {
        var seeded = await db.Players
            .Where(p => SeedDisplayNames.Contains(p.DisplayName))
            .ToListAsync();

        if (seeded.Count == 0)
            return;

        db.Players.RemoveRange(seeded);
        await db.SaveChangesAsync();
    }
}
