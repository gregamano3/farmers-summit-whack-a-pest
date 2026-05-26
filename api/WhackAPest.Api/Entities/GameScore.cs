namespace WhackAPest.Api.Entities;

public class GameScore
{
    public Guid Id { get; set; }
    public Guid PlayerId { get; set; }
    public int Score { get; set; }
    public int PestsWhacked { get; set; }
    public DateTime PlayedAt { get; set; }

    public Player Player { get; set; } = null!;
}
