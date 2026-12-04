export * from "./LeaderboardType"
export * from "./PlayerScope"
export * from "./TimeScope"
export * from "./Entry"

import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as Foundation from 'Foundation';
import * as GameKit from 'GameKit';
import * as Swift from 'Swift';

/**
 * A leaderboard for a game that Game Center stores.
 */
export class GKLeaderboard extends ObjectiveC.NSObject{
    /**
     * The localized title for the leaderboard.
     */
    title: Swift.String
    /**
     * The identifier for the group the leaderboard belongs to.
     */
    groupIdentifier: Swift.String
    /**
     * The ID that Game Center uses to identify this leaderboard.
     */
    baseLeaderboardID: Swift.String
    /**
     * The type of leaderboard, classic or recurring.
     */
    type: GameKit.GKLeaderboard.LeaderboardType
    /**
     * The date and time a recurring leaderboard occurrence starts accepting scores.
     */
    startDate: Foundation.Date
    /**
     * The date and time the next recurring leaderboard occurrence starts accepting scores.
     */
    nextStartDate: Foundation.Date
    /**
     * The duration from the start date that a recurring leaderboard occurrence accepts scores.
     */
    duration: Swift.Double
    /**
     * Loads a list of leaderboards from Game Center.
     * @paramLabel IDs
     * @paramLabel completionHandler
     */
    static loadLeaderboards(IDs: Swift.String[], completionHandler: (param0: [GameKit.GKLeaderboard[], Error])=> void): void;
    /**
     * Loads a list of leaderboards from Game Center.
     * @paramLabel IDs
     */
    static loadLeaderboards(IDs: Swift.String[]): GameKit.GKLeaderboard[];
    /**
     * Loads the previous recurring leaderboard occurrence that the player submits a score to.
     * @paramLabel completionHandler
     */
    loadPreviousOccurrence(completionHandler: (param0: [GameKit.GKLeaderboard, Error])=> void): void;
    /**
     * Loads the previous recurring leaderboard occurrence that the player submits a score to.
     */
    loadPreviousOccurrence(): GameKit.GKLeaderboard;
    /**
     * Submits a score to the leaderboard.
     * @paramLabel _
     * @paramLabel context
     * @paramLabel player
     * @paramLabel leaderboardIDs
     * @paramLabel completionHandler
     */
    static submitScore(param1: Swift.Int, context: Swift.Int, player: GameKit.GKPlayer, leaderboardIDs: Swift.String[], completionHandler: (param0: (Error))=> void): void;
    /**
     * Submits a score to the leaderboard.
     * @paramLabel _
     * @paramLabel context
     * @paramLabel player
     * @paramLabel leaderboardIDs
     */
    static submitScore(param1: Swift.Int, context: Swift.Int, player: GameKit.GKPlayer, leaderboardIDs: Swift.String[]): void;
    /**
     * Submits a score to the leaderboard.
     * @paramLabel _
     * @paramLabel context
     * @paramLabel player
     * @paramLabel completionHandler
     */
    submitScore(param1: Swift.Int, context: Swift.Int, player: GameKit.GKPlayer, completionHandler: (param0: (Error))=> void): void;
    /**
     * Submits a score to the leaderboard.
     * @paramLabel _
     * @paramLabel context
     * @paramLabel player
     */
    submitScore(param1: Swift.Int, context: Swift.Int, player: GameKit.GKPlayer): void;
    /**
     * Returns the scores for the local player and other players for the specified time period.
     * @paramLabel for
     * @paramLabel timeScope
     * @paramLabel range
     * @paramLabel completionHandler
     */
    loadEntries(_for: GameKit.GKLeaderboard.PlayerScope, timeScope: GameKit.GKLeaderboard.TimeScope, range: Foundation._NSRange, completionHandler: (param0: [GameKit.GKLeaderboard.Entry, GameKit.GKLeaderboard.Entry[], Swift.Int, Error])=> void): void;
    /**
     * Returns the scores for the local player and other players for the specified time period.
     * @paramLabel for
     * @paramLabel timeScope
     * @paramLabel range
     */
    loadEntries(_for: GameKit.GKLeaderboard.PlayerScope, timeScope: GameKit.GKLeaderboard.TimeScope, range: Foundation._NSRange): [GameKit.GKLeaderboard.Entry, GameKit.GKLeaderboard.Entry[], Swift.Int];
    /**
     * Returns the scores for the local player and other players for the specified time period.
     * @paramLabel for
     * @paramLabel timeScope
     * @paramLabel completionHandler
     */
    loadEntries(_for: GameKit.GKPlayer[], timeScope: GameKit.GKLeaderboard.TimeScope, completionHandler: (param0: [GameKit.GKLeaderboard.Entry, GameKit.GKLeaderboard.Entry[], Error])=> void): void;
    /**
     * Returns the scores for the local player and other players for the specified time period.
     * @paramLabel for
     * @paramLabel timeScope
     */
    loadEntries(_for: GameKit.GKPlayer[], timeScope: GameKit.GKLeaderboard.TimeScope): [GameKit.GKLeaderboard.Entry, GameKit.GKLeaderboard.Entry[]];
    /**
     * Initializes a leaderboard request to retrieve the scores of a specific group of players.
     */
    constructor();
    /**
     * Initializes a leaderboard request to retrieve the scores of a specific group of players.
     * @paramLabel playerIDs
     */
    constructor(playerIDs: Swift.String[]);
    /**
     * A filter that restricts the search to scores within a specific period of time.
     */
    timeScope: GameKit.GKLeaderboard.TimeScope
    /**
     * A filter that restricts the search to a subset of the players on Game Center.
     */
    playerScope: GameKit.GKLeaderboard.PlayerScope
    /**
     * The named leaderboard to retrieve information from.
     */
    identifier: Swift.String
    /**
     * The numerical score rankings to return from the search.
     */
    range: Foundation._NSRange
    /**
     * An array of 
 objects that contains the scores that the search returns.
     */
    scores: GameKit.GKScore[]
    /**
     * The size of the leaderboard.
     */
    maxRange: Swift.Int
    /**
     * The score that the local player earned.
     */
    localPlayerScore: GameKit.GKScore
    /**
     * A Boolean value that indicates whether the leaderboard object is retrieving scores.
     */
    isLoading: Swift.Bool
    /**
     * Initializes a leaderboard request to retrieve the scores of a specific group of players.
     * @paramLabel players
     */
    constructor(players: GameKit.GKPlayer[]);
    /**
     * Retrieves a set of scores from Game Center.
     * @paramLabel completionHandler
     */
    loadScores(completionHandler: (param0: [GameKit.GKScore[], Error])=> void): void;
    /**
     * Loads a list of leaderboards from Game Center.
     * @paramLabel completionHandler
     */
    static loadLeaderboards(completionHandler: (param0: [GameKit.GKLeaderboard[], Error])=> void): void;
    /**
     * Loads a list of leaderboards from Game Center.
     */
    static loadLeaderboards(): GameKit.GKLeaderboard[];
    /**
     * Loads the image for the default leaderboard.
     * @paramLabel completionHandler
     */
    loadImage(completionHandler: (param0: [UIKit.UIImage, Error])=> void): void;
    /**
     * Loads the image for the default leaderboard.
     */
    loadImage(): UIKit.UIImage;
}