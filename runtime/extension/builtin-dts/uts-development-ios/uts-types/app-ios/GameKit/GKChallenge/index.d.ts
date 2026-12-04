import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as GameKit from 'GameKit';

/**
 * A challenge issued by the local player to another player.
 */
export class GKChallenge extends ObjectiveC.NSObject{
    /**
     * Loads the list of outstanding challenges.
     * @paramLabel completionHandler
     */
    static loadReceivedChallenges(completionHandler: (param0: [GameKit.GKChallenge[], Error])=> void): void;
    /**
     * Loads the list of outstanding challenges.
     */
    static loadReceivedChallenges(): GameKit.GKChallenge[];
    /**
     * Declines a challenge that another player issues to the local player.
     */
    decline(): void;
    /**
     * The player who issues the challenge.
     */
    issuingPlayer: GameKit.GKPlayer
    /**
     * The player who receives the challenge.
     */
    receivingPlayer: GameKit.GKPlayer
    /**
     * The current state of the challenge.
     */
    state: GameKit.GKChallengeState
    /**
     * The date the player issued the challenge.
     */
    issueDate: Foundation.Date
    /**
     * The date the challenged player completed the challenge.
     */
    completionDate: Foundation.Date
    /**
     * A text message that describes the challenge.
     */
    message: Swift.String
    constructor();
    /**
     * The player who issues the challenge.
     */
    issuingPlayerID: Swift.String
    /**
     * The player who receives the challenge.
     */
    receivingPlayerID: Swift.String
}