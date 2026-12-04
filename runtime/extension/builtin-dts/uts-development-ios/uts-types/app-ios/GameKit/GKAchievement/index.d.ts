import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as GameKit from 'GameKit';

/**
 * An achievement you can award a player as they make progress toward and reach a goal in your game.
 */
export class GKAchievement extends ObjectiveC.NSObject{
    /**
     * Loads the achievements that you previously reported the player making progress toward.
     * @paramLabel completionHandler
     */
    static loadAchievements(completionHandler: (param0: [GameKit.GKAchievement[], Error])=> void): void;
    /**
     * Loads the achievements that you previously reported the player making progress toward.
     */
    static loadAchievements(): GameKit.GKAchievement[];
    /**
     * Resets the percentage completed for all of the player’s achievements.
     * @paramLabel completionHandler
     */
    static resetAchievements(completionHandler: (param0: (Error))=> void): void;
    /**
     * Resets the percentage completed for all of the player’s achievements.
     */
    static resetAchievements(): void;
    /**
     * Initializes an achievement for a specific player.
     * @paramLabel identifier
     */
    constructor(identifier: Swift.String);
    /**
     * Initializes an achievement for a specific player.
     * @paramLabel identifier
     * @paramLabel player
     */
    constructor(identifier: Swift.String, player: GameKit.GKPlayer);
    /**
     * Reports the player’s progress to Game Center.
     * @paramLabel _
     * @paramLabel withCompletionHandler
     */
    static report(param1: GameKit.GKAchievement[], withCompletionHandler: (param0: (Error))=> void): void;
    /**
     * Reports the player’s progress to Game Center.
     * @paramLabel _
     */
    static report(param1: GameKit.GKAchievement[]): void;
    /**
     * The identifier for the achievement that you enter in App Store Connect. 
     */
    identifier: Swift.String
    /**
     * A percentage value that states how far the player has progressed on the achievement.
     */
    percentComplete: Swift.Double
    /**
     * A Boolean value that states whether the player has completed the achievement.
     */
    isCompleted: Swift.Bool
    /**
     * The last time your game reported progress on the achievement for the player.
     */
    lastReportedDate: Foundation.Date
    /**
     * A Boolean value that indicates whether GameKit displays a banner when the player completes the achievement.
     */
    showsCompletionBanner: Swift.Bool
    /**
     * The player who earned the achievement.
     */
    player: GameKit.GKPlayer
    /**
     * Initializes an achievement for a specific player.
     */
    constructor();
    /**
     * Initializes an achievement for a specific player.
     * @paramLabel identifier
     * @paramLabel forPlayer
     */
    constructor(identifier: Swift.String, forPlayer: Swift.String);
    /**
     * A string that identifies the player who earned the achievement.
     */
    playerID: Swift.String
    /**
     * Finds the subset of players who can earn an achievement.
     * @paramLabel _
     * @paramLabel withCompletionHandler
     */
    selectChallengeablePlayers(param1: GameKit.GKPlayer[], withCompletionHandler: (param0: [GameKit.GKPlayer[], Error])=> void): void;
    /**
     * Finds the subset of players who can earn an achievement.
     * @paramLabel _
     */
    selectChallengeablePlayers(param1: GameKit.GKPlayer[]): GameKit.GKPlayer[];
    /**
     * Reports the player’s progress to Game Center.
     * @paramLabel _
     * @paramLabel withEligibleChallenges
     * @paramLabel withCompletionHandler
     */
    static report(param1: GameKit.GKAchievement[], withEligibleChallenges: GameKit.GKChallenge[], withCompletionHandler: (param0: (Error))=> void): void;
    /**
     * Reports the player’s progress to Game Center.
     * @paramLabel _
     * @paramLabel withEligibleChallenges
     */
    static report(param1: GameKit.GKAchievement[], withEligibleChallenges: GameKit.GKChallenge[]): void;
    /**
     * Finds the subset of players who can earn an achievement.
     * @paramLabel _
     * @paramLabel withCompletionHandler
     */
    selectChallengeablePlayerIDs(param1: Swift.String[], withCompletionHandler: (param0: [Swift.String[], Error])=> void): void;
    /**
     * Provides a challenge compose view controller with preselected player identifiers and a message.
     * @paramLabel withMessage
     * @paramLabel players
     * @paramLabel completionHandler
     */
    challengeComposeController(withMessage: Swift.String, players: GameKit.GKPlayer[], completionHandler: (param0: [UIKit.UIViewController, Swift.Bool, Swift.String[]])=> void): UIKit.UIViewController;
    /**
     * Provides a challenge compose view controller with preselected player identifiers and a message.
     * @paramLabel withPlayers
     * @paramLabel message
     * @paramLabel completionHandler
     */
    challengeComposeController(withPlayers: Swift.String[], message: Swift.String, completionHandler: (param0: [UIKit.UIViewController, Swift.Bool, Swift.String[]])=> void): UIKit.UIViewController;
}