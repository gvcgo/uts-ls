import * as ObjectiveC from 'ObjectiveC';
import * as GameKit from 'GameKit';

/**
 * A type of challenge where a player must beat the leaderboard score of another player.
 */
export class GKScoreChallenge extends GameKit.GKChallenge{
    /**
     * The challenger’s leaderboard score that the player must beat.
     */
    score: GameKit.GKScore
    constructor();
}