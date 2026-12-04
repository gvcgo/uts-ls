export * from "./Outcome"
export * from "./Status"

import * as ObjectiveC from 'ObjectiveC';
import * as GameKit from 'GameKit';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

/**
 * An object that encapsulates the match data for games where players take turns.
 */
export class GKTurnBasedMatch extends ObjectiveC.NSObject{
    /**
     * A unique identifier for the turn-based match.
     */
    matchID: Swift.String
    /**
     * The date that Game Center created the match.
     */
    creationDate: Foundation.Date
    /**
     * The players that participate in a turn-based match.
     */
    participants: GameKit.GKTurnBasedParticipant[]
    /**
     * The state of the match, such as whether the match is open or has ended.
     */
    status: GameKit.GKTurnBasedMatch.Status
    /**
     * The participant whose turn it is.
     */
    currentParticipant: GameKit.GKTurnBasedParticipant
    /**
     * The game-specific data that you store in Game Center and pass between participants through a match object.
     */
    matchData: Foundation.Data
    /**
     * Sends a localized message from the current participant to all other participants when you end a turn, forfeit a match, or end a match.
     * @paramLabel _
     * @paramLabel arguments
     */
    setLocalizableMessageWithKey(param1: Swift.String, arguments: Swift.String[]): void;
    /**
     * A message from the current participant to all other participants when you end a turn, forfeit a match, or end a match.
     */
    message: Swift.String
    /**
     * The maximum size of the match data.
     */
    matchDataMaximumSize: Swift.Int
    /**
     * The exchange requests that are active or complete.
     */
    exchanges: GameKit.GKTurnBasedExchange[]
    /**
     * The exchanges that the local player needs to accept or reject.
     */
    activeExchanges: GameKit.GKTurnBasedExchange[]
    /**
     * The exchange requests that all recipients replied to and the current participant needs to save.
     */
    completedExchanges: GameKit.GKTurnBasedExchange[]
    /**
     * The maximum size of the exchange data.
     */
    exchangeDataMaximumSize: Swift.Int
    /**
     * The maximum number of exchanges the local player can initiate.
     */
    exchangeMaxInitiatedExchangesPerPlayer: Swift.Int
    /**
     * Creates a new match or finds an existing match that needs a player.
     * @paramLabel for
     * @paramLabel withCompletionHandler
     */
    static find(_for: GameKit.GKMatchRequest, withCompletionHandler: (param0: [GameKit.GKTurnBasedMatch, Error])=> void): void;
    /**
     * Creates a new match or finds an existing match that needs a player.
     * @paramLabel for
     */
    static find(_for: GameKit.GKMatchRequest): GameKit.GKTurnBasedMatch;
    /**
     * Fetches the turn-based matches from Game Center that the local player participates in.
     * @paramLabel completionHandler
     */
    static loadMatches(completionHandler: (param0: [GameKit.GKTurnBasedMatch[], Error])=> void): void;
    /**
     * Fetches the turn-based matches from Game Center that the local player participates in.
     */
    static loadMatches(): GameKit.GKTurnBasedMatch[];
    /**
     * Loads a specific match with the specified identifier.
     * @paramLabel withID
     * @paramLabel withCompletionHandler
     */
    static load(withID: Swift.String, withCompletionHandler: (param0: [GameKit.GKTurnBasedMatch, Error])=> void): void;
    /**
     * Loads a specific match with the specified identifier.
     * @paramLabel withID
     */
    static load(withID: Swift.String): GameKit.GKTurnBasedMatch;
    /**
     * Creates a new turn-based match with the same participants from an existing match.
     * @paramLabel completionHandler
     */
    rematch(completionHandler: (param0: [GameKit.GKTurnBasedMatch, Error])=> void): void;
    /**
     * Creates a new turn-based match with the same participants from an existing match.
     */
    rematch(): GameKit.GKTurnBasedMatch;
    /**
     * Accepts an invitation for the local player to join a turn-based match.
     * @paramLabel completionHandler
     */
    acceptInvite(completionHandler: (param0: [GameKit.GKTurnBasedMatch, Error])=> void): void;
    /**
     * Accepts an invitation for the local player to join a turn-based match.
     */
    acceptInvite(): GameKit.GKTurnBasedMatch;
    /**
     * Declines an invitation for the local player to join a turn-based match.
     * @paramLabel completionHandler
     */
    declineInvite(completionHandler: (param0: (Error))=> void): void;
    /**
     * Declines an invitation for the local player to join a turn-based match.
     */
    declineInvite(): void;
    /**
     * Removes a match from Game Center that the local player participants in.
     * @paramLabel completionHandler
     */
    remove(completionHandler: (param0: (Error))=> void): void;
    /**
     * Removes a match from Game Center that the local player participants in.
     */
    remove(): void;
    /**
     * Fetches your game-specific data that you store in Game Center when ending a turn, saving a turn, or leaving a match.
     * @paramLabel completionHandler
     */
    loadMatchData(completionHandler: (param0: [Foundation.Data, Error])=> void): void;
    /**
     * Fetches your game-specific data that you store in Game Center when ending a turn, saving a turn, or leaving a match.
     */
    loadMatchData(): Foundation.Data;
    /**
     * Updates the data stored on Game Center for the current match.
     * @paramLabel withNextParticipants
     * @paramLabel turnTimeout
     * @paramLabel match
     * @paramLabel completionHandler
     */
    endTurn(withNextParticipants: GameKit.GKTurnBasedParticipant[], turnTimeout: Swift.Double, match: Foundation.Data, completionHandler: (param0: (Error))=> void): void;
    /**
     * Updates the data stored on Game Center for the current match.
     * @paramLabel withNextParticipants
     * @paramLabel turnTimeout
     * @paramLabel match
     */
    endTurn(withNextParticipants: GameKit.GKTurnBasedParticipant[], turnTimeout: Swift.Double, match: Foundation.Data): void;
    /**
     * Resigns the current player from the match without ending the match.
     * @paramLabel with
     * @paramLabel nextParticipants
     * @paramLabel turnTimeout
     * @paramLabel match
     * @paramLabel completionHandler
     */
    participantQuitInTurn(_with: GameKit.GKTurnBasedMatch.Outcome, nextParticipants: GameKit.GKTurnBasedParticipant[], turnTimeout: Swift.Double, match: Foundation.Data, completionHandler: (param0: (Error))=> void): void;
    /**
     * Resigns the current player from the match without ending the match.
     * @paramLabel with
     * @paramLabel nextParticipants
     * @paramLabel turnTimeout
     * @paramLabel match
     */
    participantQuitInTurn(_with: GameKit.GKTurnBasedMatch.Outcome, nextParticipants: GameKit.GKTurnBasedParticipant[], turnTimeout: Swift.Double, match: Foundation.Data): void;
    /**
     * Forfeits the match on behalf of the local player when it’s not their turn.
     * @paramLabel with
     * @paramLabel withCompletionHandler
     */
    participantQuitOutOfTurn(_with: GameKit.GKTurnBasedMatch.Outcome, withCompletionHandler: (param0: (Error))=> void): void;
    /**
     * Forfeits the match on behalf of the local player when it’s not their turn.
     * @paramLabel with
     */
    participantQuitOutOfTurn(_with: GameKit.GKTurnBasedMatch.Outcome): void;
    /**
     * Ends the match while submitting all of the scores and achievements.
     * @paramLabel withMatch
     * @paramLabel completionHandler
     */
    endMatchInTurn(withMatch: Foundation.Data, completionHandler: (param0: (Error))=> void): void;
    /**
     * Ends the match while submitting all of the scores and achievements.
     * @paramLabel withMatch
     */
    endMatchInTurn(withMatch: Foundation.Data): void;
    /**
     * Ends the match while submitting all of the scores and achievements.
     * @paramLabel withMatch
     * @paramLabel scores
     * @paramLabel achievements
     * @paramLabel completionHandler
     */
    endMatchInTurn(withMatch: Foundation.Data, scores: GameKit.GKScore[], achievements: GameKit.GKAchievement[], completionHandler: (param0: (Error))=> void): void;
    /**
     * Ends the match while submitting all of the scores and achievements.
     * @paramLabel withMatch
     * @paramLabel scores
     * @paramLabel achievements
     */
    endMatchInTurn(withMatch: Foundation.Data, scores: GameKit.GKScore[], achievements: GameKit.GKAchievement[]): void;
    /**
     * Ends the match while submitting all of the scores and achievements.
     * @paramLabel withMatch
     * @paramLabel leaderboardScores
     * @paramLabel achievements
     * @paramLabel completionHandler
     */
    endMatchInTurn(withMatch: Foundation.Data, leaderboardScores: GameKit.GKLeaderboardScore[], achievements: any[], completionHandler: (param0: (Error))=> void): void;
    /**
     * Ends the match while submitting all of the scores and achievements.
     * @paramLabel withMatch
     * @paramLabel leaderboardScores
     * @paramLabel achievements
     */
    endMatchInTurn(withMatch: Foundation.Data, leaderboardScores: GameKit.GKLeaderboardScore[], achievements: any[]): void;
    /**
     * Saves your match data in Game Center without ending the turn.
     * @paramLabel withMatch
     * @paramLabel completionHandler
     */
    saveCurrentTurn(withMatch: Foundation.Data, completionHandler: (param0: (Error))=> void): void;
    /**
     * Saves your match data in Game Center without ending the turn.
     * @paramLabel withMatch
     */
    saveCurrentTurn(withMatch: Foundation.Data): void;
    /**
     * Saves match data for completed exchanges without ending the turn.
     * @paramLabel _
     * @paramLabel withResolvedExchanges
     * @paramLabel completionHandler
     */
    saveMergedMatch(param1: Foundation.Data, withResolvedExchanges: GameKit.GKTurnBasedExchange[], completionHandler: (param0: (Error))=> void): void;
    /**
     * Saves match data for completed exchanges without ending the turn.
     * @paramLabel _
     * @paramLabel withResolvedExchanges
     */
    saveMergedMatch(param1: Foundation.Data, withResolvedExchanges: GameKit.GKTurnBasedExchange[]): void;
    /**
     * Sends an exchange request that contains your game data to one or more participants.
     * @paramLabel to
     * @paramLabel data
     * @paramLabel localizableMessageKey
     * @paramLabel arguments
     * @paramLabel timeout
     * @paramLabel completionHandler
     */
    sendExchange(to: GameKit.GKTurnBasedParticipant[], data: Foundation.Data, localizableMessageKey: Swift.String, arguments: Swift.String[], timeout: Swift.Double, completionHandler: (param0: [GameKit.GKTurnBasedExchange, Error])=> void): void;
    /**
     * Sends an exchange request that contains your game data to one or more participants.
     * @paramLabel to
     * @paramLabel data
     * @paramLabel localizableMessageKey
     * @paramLabel arguments
     * @paramLabel timeout
     */
    sendExchange(to: GameKit.GKTurnBasedParticipant[], data: Foundation.Data, localizableMessageKey: Swift.String, arguments: Swift.String[], timeout: Swift.Double): GameKit.GKTurnBasedExchange;
    /**
     * Sends a reminder from one participant to a specific set of other participants.
     * @paramLabel to
     * @paramLabel localizableMessageKey
     * @paramLabel arguments
     * @paramLabel completionHandler
     */
    sendReminder(to: GameKit.GKTurnBasedParticipant[], localizableMessageKey: Swift.String, arguments: Swift.String[], completionHandler: (param0: (Error))=> void): void;
    /**
     * Sends a reminder from one participant to a specific set of other participants.
     * @paramLabel to
     * @paramLabel localizableMessageKey
     * @paramLabel arguments
     */
    sendReminder(to: GameKit.GKTurnBasedParticipant[], localizableMessageKey: Swift.String, arguments: Swift.String[]): void;
    constructor();
}