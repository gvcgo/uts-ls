import * as ObjectiveC from 'ObjectiveC';
import * as GameKit from 'GameKit';

/**
 * A type of challenge where a player must earn another player’s achievement.
 */
export class GKAchievementChallenge extends GameKit.GKChallenge{
    /**
     * The achievement that the player must earn to complete the challenge.
     */
    achievement: GameKit.GKAchievement
    constructor();
}