import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as GameKit from 'GameKit';

export namespace GKLeaderboard{
    /**
     * Information about a single score by a player on a leaderboard.
     */
    export class Entry extends ObjectiveC.NSObject{
        /**
         * The player who earns the score.
         */
        player: GameKit.GKPlayer
        /**
         * The position of the score in the results of a leaderboard search.
         */
        rank: Swift.Int
        /**
         * The score that the player earns.
         */
        score: Swift.Int
        /**
         * The player’s score as a localized string.
         */
        formattedScore: Swift.String
        /**
         * An integer value that your game uses.
         */
        context: Swift.Int
        /**
         * The date and time when the player earns the score.
         */
        date: Foundation.Date
        /**
         * Provides a challenge compose view controller with preselected player identifiers and a preformatted, player-editable message.
         * @paramLabel withMessage
         * @paramLabel players
         * @paramLabel completionHandler
         */
        challengeComposeController(withMessage: Swift.String, players: GameKit.GKPlayer[], completionHandler: (param0: [UIKit.UIViewController, Swift.Bool, Swift.String[]])=> void): UIKit.UIViewController;
    }
}