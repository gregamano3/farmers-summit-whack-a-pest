namespace WhackAPest.Api.Dtos;

public record CreatePlayerRequest(string DisplayName, string? FarmName);

public record PlayerResponse(Guid Id, string DisplayName, string? FarmName);

public record PlayerStatsResponse(
    int TotalPestsWhacked,
    int TotalPoints,
    int PersonalBest,
    int GamesPlayed
);

public record SubmitScoreRequest(Guid PlayerId, int Score, int PestsWhacked);

public record SubmitScoreResponse(int Score, int Rank, int PestsWhacked);

public record LeaderboardEntryResponse(
    int Rank,
    Guid PlayerId,
    string DisplayName,
    string? FarmName,
    int Score,
    bool IsCurrentPlayer
);

public record LeaderboardAroundResponse(
    IReadOnlyList<LeaderboardEntryResponse> Entries,
    int? CurrentPlayerRank
);
