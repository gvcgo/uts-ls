import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as GameKit from 'GameKit';

/**
 * Information about a player’s score on a leaderboard.
 */
export class GKLeaderboardScore extends ObjectiveC.NSObject{
    /**
     * The player who earns the score.
     */
    player: GameKit.GKPlayer
    /**
     * The score that the player earns.
     */
    value: Swift.Int
    /**
     * An integer value that your game uses.
     */
    context: Swift.Int
    /**
     * The ID that Game Center uses for the leaderboard.
     */
    leaderboardID: Swift.String
    constructor();
}