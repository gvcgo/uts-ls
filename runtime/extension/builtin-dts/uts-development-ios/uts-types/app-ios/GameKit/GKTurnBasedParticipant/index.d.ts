export * from "./Status"

import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as GameKit from 'GameKit';

/**
 * A participant in a turn-based match.
 */
export class GKTurnBasedParticipant extends ObjectiveC.NSObject{
    /**
     * The player object containing the participant details.
     */
    player: GameKit.GKPlayer
    /**
     * The date and time that this participant last took a turn in the game.
     */
    lastTurnDate: Foundation.Date
    /**
     * The status of the participant.
     */
    status: GameKit.GKTurnBasedParticipant.Status
    /**
     * The conclusion or results of a participant in a match.
     */
    matchOutcome: GameKit.GKTurnBasedMatch.Outcome
    /**
     * The date and time that the participant’s turn timed out.
     */
    timeoutDate: Foundation.Date
    constructor();
    /**
     * The player identifier for this participant.
     */
    playerID: Swift.String
}