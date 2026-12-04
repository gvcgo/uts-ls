export namespace GKTurnBasedParticipant{
    /**
     * The state the participant is in during the match.
     */
    export enum Status{
        unknown,
        invited,
        declined,
        matching,
        active,
        done,
    }
}