export namespace GKTurnBasedMatch{
    /**
     * The state of a participant when they forfeit a match or when a match ends.
     */
    export enum Outcome{
        none,
        quit,
        won,
        lost,
        tied,
        timeExpired,
        first,
        second,
        third,
        fourth,
        customRange,
    }
}