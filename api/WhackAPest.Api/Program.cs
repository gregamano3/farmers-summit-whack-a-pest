using Microsoft.EntityFrameworkCore;
using WhackAPest.Api.Data;
using WhackAPest.Api.Dtos;
using WhackAPest.Api.Entities;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseSqlite(builder.Configuration.GetConnectionString("Default")));

builder.Services.AddCors(options =>
{
    options.AddDefaultPolicy(policy =>
        policy.WithOrigins("http://localhost:5173", "http://127.0.0.1:5173")
            .AllowAnyHeader()
            .AllowAnyMethod());
});

var app = builder.Build();

app.UseCors();

using (var scope = app.Services.CreateScope())
{
    var db = scope.ServiceProvider.GetRequiredService<AppDbContext>();
    await db.Database.EnsureCreatedAsync();
    await DbSeeder.PurgeLegacySeedPlayersAsync(db);
}

static async Task<PlayerStatsResponse> GetStats(AppDbContext db, Guid playerId)
{
    var scores = await db.GameScores.Where(s => s.PlayerId == playerId).ToListAsync();
    return new PlayerStatsResponse(
        scores.Sum(s => s.PestsWhacked),
        scores.Sum(s => s.Score),
        scores.Count > 0 ? scores.Max(s => s.Score) : 0,
        scores.Count
    );
}

static async Task<List<(Guid PlayerId, int BestScore)>> GetBestScores(AppDbContext db)
{
    return await db.GameScores
        .GroupBy(s => s.PlayerId)
        .Select(g => new { PlayerId = g.Key, BestScore = g.Max(s => s.Score) })
        .OrderByDescending(x => x.BestScore)
        .Select(x => new ValueTuple<Guid, int>(x.PlayerId, x.BestScore))
        .ToListAsync();
}

app.MapPost("/api/players", async (CreatePlayerRequest req, AppDbContext db) =>
{
    if (string.IsNullOrWhiteSpace(req.DisplayName))
        return Results.BadRequest("DisplayName is required.");

    var player = new Player
    {
        Id = Guid.NewGuid(),
        DisplayName = req.DisplayName.Trim(),
        FarmName = string.IsNullOrWhiteSpace(req.FarmName) ? null : req.FarmName.Trim(),
        CreatedAt = DateTime.UtcNow,
    };
    db.Players.Add(player);
    await db.SaveChangesAsync();
    return Results.Created($"/api/players/{player.Id}", new PlayerResponse(player.Id, player.DisplayName, player.FarmName));
});

app.MapGet("/api/players/{id:guid}", async (Guid id, AppDbContext db) =>
{
    var player = await db.Players.FindAsync(id);
    if (player is null) return Results.NotFound();
    var stats = await GetStats(db, id);
    return Results.Ok(new { player = new PlayerResponse(player.Id, player.DisplayName, player.FarmName), stats });
});

app.MapGet("/api/players/{id:guid}/stats", async (Guid id, AppDbContext db) =>
{
    if (!await db.Players.AnyAsync(p => p.Id == id))
        return Results.NotFound();
    return Results.Ok(await GetStats(db, id));
});

app.MapPost("/api/scores", async (SubmitScoreRequest req, AppDbContext db) =>
{
    if (!await db.Players.AnyAsync(p => p.Id == req.PlayerId))
        return Results.NotFound("Player not found.");

    var score = new GameScore
    {
        Id = Guid.NewGuid(),
        PlayerId = req.PlayerId,
        Score = req.Score,
        PestsWhacked = req.PestsWhacked,
        PlayedAt = DateTime.UtcNow,
    };
    db.GameScores.Add(score);
    await db.SaveChangesAsync();

    var rankings = await GetBestScores(db);
    var rank = rankings.FindIndex(r => r.PlayerId == req.PlayerId) + 1;
    if (rank == 0) rank = rankings.Count;

    return Results.Ok(new SubmitScoreResponse(req.Score, rank, req.PestsWhacked));
});

app.MapGet("/api/leaderboard", async (int? limit, Guid? playerId, AppDbContext db) =>
{
    var take = Math.Clamp(limit ?? 10, 1, 50);
    var rankings = await GetBestScores(db);
    var top = rankings.Take(take).ToList();

    var playerIds = top.Select(t => t.PlayerId).ToList();
    var players = await db.Players.Where(p => playerIds.Contains(p.Id)).ToDictionaryAsync(p => p.Id);

    var entries = top.Select((r, i) =>
    {
        var p = players[r.PlayerId];
        return new LeaderboardEntryResponse(
            i + 1,
            r.PlayerId,
            p.DisplayName,
            p.FarmName,
            r.BestScore,
            playerId.HasValue && r.PlayerId == playerId.Value
        );
    }).ToList();

    return Results.Ok(entries);
});

async Task<IResult> ResetAllScores(AppDbContext db)
{
    await db.GameScores.ExecuteDeleteAsync();
    return Results.Ok(new { message = "All scores cleared." });
}

async Task<IResult> ResetPlayerScores(Guid id, AppDbContext db)
{
    if (!await db.Players.AnyAsync(p => p.Id == id))
        return Results.NotFound();

    await db.GameScores.Where(s => s.PlayerId == id).ExecuteDeleteAsync();
    return Results.Ok(new { message = "Your scores were cleared." });
}

app.MapPost("/api/scores/reset", ResetAllScores);
app.MapDelete("/api/scores", ResetAllScores);

app.MapPost("/api/players/{id:guid}/scores/reset", ResetPlayerScores);
app.MapDelete("/api/players/{id:guid}/scores", ResetPlayerScores);

app.MapGet("/api/leaderboard/around/{playerId:guid}", async (Guid playerId, AppDbContext db) =>
{
    if (!await db.Players.AnyAsync(p => p.Id == playerId))
        return Results.NotFound();

    var rankings = await GetBestScores(db);
    var idx = rankings.FindIndex(r => r.PlayerId == playerId);
    if (idx < 0)
    {
        var player = await db.Players.FindAsync(playerId);
        var playerBest = await db.GameScores.Where(s => s.PlayerId == playerId).MaxAsync(s => (int?)s.Score) ?? 0;
        return Results.Ok(new LeaderboardAroundResponse(
            new List<LeaderboardEntryResponse>
            {
                new(0, playerId, player!.DisplayName, player.FarmName, playerBest, true),
            },
            null
        ));
    }

    var start = Math.Max(0, idx - 2);
    var slice = rankings.Skip(start).Take(5).ToList();
    var ids = slice.Select(s => s.PlayerId).ToList();
    var players = await db.Players.Where(p => ids.Contains(p.Id)).ToDictionaryAsync(p => p.Id);

    var entries = slice.Select((r, i) =>
    {
        var p = players[r.PlayerId];
        return new LeaderboardEntryResponse(
            start + i + 1,
            r.PlayerId,
            p.DisplayName,
            p.FarmName,
            r.BestScore,
            r.PlayerId == playerId
        );
    }).ToList();

    return Results.Ok(new LeaderboardAroundResponse(entries, idx + 1));
});

app.Run();
