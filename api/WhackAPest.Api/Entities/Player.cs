namespace WhackAPest.Api.Entities;

public class Player
{
    public Guid Id { get; set; }
    public string DisplayName { get; set; } = string.Empty;
    public string? FarmName { get; set; }
    public DateTime CreatedAt { get; set; }

    public ICollection<GameScore> Scores { get; set; } = new List<GameScore>();
}
