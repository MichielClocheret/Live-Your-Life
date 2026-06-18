namespace LiveYourLife.Domain.Model;

public abstract class EventCard
{
    public abstract string Title { get; }
    public abstract string Description { get; }

    public virtual int BonusRolls(PlayerState player) => 0;

    public abstract EventOutcome Resolve(PlayerState player, int diceRoll);

    protected static int Tier(int roll) =>
        roll <= 2 ? 0
        : roll <= 4 ? 1
        : 2;

    public override string ToString() => Title;
}
