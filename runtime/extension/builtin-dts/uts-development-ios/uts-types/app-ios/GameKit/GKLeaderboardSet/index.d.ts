import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as GameKit from 'GameKit';
import * as Swift from 'Swift';

/**
 * Organizes leaderboards into logical and coherent groups.
 */
export class GKLeaderboardSet extends ObjectiveC.NSObject{
    /**
     * The localized title for the leaderboard set.
     */
    title: Swift.String
    /**
     * The identifier for the group that the leaderboard set belongs to.
     */
    groupIdentifier: Swift.String
    /**
     * The identifier for the leaderboard set.
     */
    identifier: Swift.String
    /**
     * Loads all of the leaderboard sets you configure for your game.
     * @paramLabel completionHandler
     */
    static loadLeaderboardSets(completionHandler: (param0: [GameKit.GKLeaderboardSet[], Error])=> void): void;
    /**
     * Loads all of the leaderboard sets you configure for your game.
     */
    static loadLeaderboardSets(): GameKit.GKLeaderboardSet[];
    /**
     * Loads all of the leaderboards for the current leaderboard set.
     * @paramLabel handler
     */
    loadLeaderboards(handler: (param0: [GameKit.GKLeaderboard[], Error])=> void): void;
    constructor();
    /**
     * Loads all of the leaderboards for the current leaderboard set.
     * @paramLabel completionHandler
     */
    loadLeaderboards(completionHandler: (param0: [GameKit.GKLeaderboard[], Error])=> void): void;
    /**
     * Loads all of the leaderboards for the current leaderboard set.
     */
    loadLeaderboards(): GameKit.GKLeaderboard[];
    /**
     * Loads the localized image that you associate with the leaderboard set.
     * @paramLabel completionHandler
     */
    loadImage(completionHandler: (param0: [UIKit.UIImage, Error])=> void): void;
    /**
     * Loads the localized image that you associate with the leaderboard set.
     */
    loadImage(): UIKit.UIImage;
}