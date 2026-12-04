import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as GameKit from 'GameKit';

/**
 * An object containing information for a score that was earned by the player.
 */
export class GKScore extends ObjectiveC.NSObject{
    /**
     * Returns an initialized score object for the specified leaderboard and player.
     * @paramLabel leaderboardIdentifier
     */
    constructor(leaderboardIdentifier: Swift.String);
    /**
     * Returns an initialized score object for the specified leaderboard and player.
     * @paramLabel leaderboardIdentifier
     * @paramLabel player
     */
    constructor(leaderboardIdentifier: Swift.String, player: GameKit.GKPlayer);
    /**
     * The score earned by the player.
     */
    value: Swift.Int64
    /**
     * Returns the player’s score as a localized string.
     */
    formattedValue: Swift.String
    /**
     * The identifier for the leaderboard.
     */
    leaderboardIdentifier: Swift.String
    /**
     * An integer value used by your game.
     */
    context: Swift.UInt64
    /**
     * The date and time when the score was earned.
     */
    date: Foundation.Date
    /**
     * The player who earned the score.
     */
    player: GameKit.GKPlayer
    /**
     * The position of the score in the results of a leaderboard search.
     */
    rank: Swift.Int
    /**
     * A Boolean value that indicates whether this score should also update the default leaderboard.
     */
    shouldSetDefaultLeaderboard: Swift.Bool
    /**
     * Reports a score to Game Center.
     * @paramLabel _
     * @paramLabel withCompletionHandler
     */
    static report(param1: GameKit.GKScore[], withCompletionHandler: (param0: (Error))=> void): void;
    /**
     * Reports a score to Game Center.
     * @paramLabel _
     */
    static report(param1: GameKit.GKScore[]): void;
    /**
     * Returns an initialized score object for the specified leaderboard and player.
     */
    constructor();
    /**
     * Returns an initialized score object for the specified leaderboard and player.
     * @paramLabel leaderboardIdentifier
     * @paramLabel forPlayer
     */
    constructor(leaderboardIdentifier: Swift.String, forPlayer: Swift.String);
    /**
     * The player identifier for the player that earned the score.
     */
    playerID: Swift.String
    /**
     * Reports a score to Game Center.
     * @paramLabel _
     * @paramLabel withEligibleChallenges
     * @paramLabel withCompletionHandler
     */
    static report(param1: GameKit.GKScore[], withEligibleChallenges: GameKit.GKChallenge[], withCompletionHandler: (param0: (Error))=> void): void;
    /**
     * Reports a score to Game Center.
     * @paramLabel _
     * @paramLabel withEligibleChallenges
     */
    static report(param1: GameKit.GKScore[], withEligibleChallenges: GameKit.GKChallenge[]): void;
    /**
     * Reports a score to Game Center.
     * @paramLabel _
     * @paramLabel withEligibleChallenges
     * @paramLabel withCompletionHandler
     */
    static report(param1: GameKit.GKLeaderboardScore[], withEligibleChallenges: GameKit.GKChallenge[], withCompletionHandler: (param0: (Error))=> void): void;
    /**
     * Reports a score to Game Center.
     * @paramLabel _
     * @paramLabel withEligibleChallenges
     */
    static report(param1: GameKit.GKLeaderboardScore[], withEligibleChallenges: GameKit.GKChallenge[]): void;
    /**
     * Provides a challenge compose view controller with pre-selected player identifiers and a preformatted, player-editable message.
     * @paramLabel withMessage
     * @paramLabel players
     * @paramLabel completionHandler
     */
    challengeComposeController(withMessage: Swift.String, players: GameKit.GKPlayer[], completionHandler: (param0: [UIKit.UIViewController, Swift.Bool, Swift.String[]])=> void): UIKit.UIViewController;
    /**
     * Provides a challenge compose view controller with pre-selected player identifiers and a preformatted, player-editable message.
     * @paramLabel withPlayers
     * @paramLabel message
     * @paramLabel completionHandler
     */
    challengeComposeController(withPlayers: Swift.String[], message: Swift.String, completionHandler: (param0: [UIKit.UIViewController, Swift.Bool, Swift.String[]])=> void): UIKit.UIViewController;
}