export namespace GKTurnBasedMatch{
    /**
     * The states of a match from when it’s created to when it ends.
     */
    export enum Status{
        unknown,
        open,
        ended,
        matching,
    }
}