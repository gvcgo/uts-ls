import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as GameKit from 'GameKit';

/**
 * An object that creates matches with other players without presenting an interface to the players.
 */
export class GKMatchmaker extends ObjectiveC.NSObject{
    /**
     * Returns the singleton matchmaker instance.
     */
    static shared(): GameKit.GKMatchmaker;
    /**
     * Creates a match from an invitation that the local player accepts.
     * @paramLabel for
     * @paramLabel completionHandler
     */
    match(_for: GameKit.GKInvite, completionHandler: (param0: [GameKit.GKMatch, Error])=> void): void;
    /**
     * Creates a match from an invitation that the local player accepts.
     * @paramLabel for
     */
    match(_for: GameKit.GKInvite): GameKit.GKMatch;
    /**
     * Initiates a request to find players for a peer-to-peer match.
     * @paramLabel for
     * @paramLabel withCompletionHandler
     */
    findMatch(_for: GameKit.GKMatchRequest, withCompletionHandler: (param0: [GameKit.GKMatch, Error])=> void): void;
    /**
     * Initiates a request to find players for a peer-to-peer match.
     * @paramLabel for
     */
    findMatch(_for: GameKit.GKMatchRequest): GameKit.GKMatch;
    /**
     * Initiates a request to find players for a hosted match.
     * @paramLabel forHostedRequest
     * @paramLabel withCompletionHandler
     */
    findPlayers(forHostedRequest: GameKit.GKMatchRequest, withCompletionHandler: (param0: [GameKit.GKPlayer[], Error])=> void): void;
    /**
     * Initiates a request to find players for a hosted match.
     * @paramLabel forHostedRequest
     */
    findPlayers(forHostedRequest: GameKit.GKMatchRequest): GameKit.GKPlayer[];
    /**
     * Invites additional players to an existing match.
     * @paramLabel to
     * @paramLabel matchRequest
     * @paramLabel completionHandler
     */
    addPlayers(to: GameKit.GKMatch, matchRequest: GameKit.GKMatchRequest, completionHandler: (param0: (Error))=> void): void;
    /**
     * Invites additional players to an existing match.
     * @paramLabel to
     * @paramLabel matchRequest
     */
    addPlayers(to: GameKit.GKMatch, matchRequest: GameKit.GKMatchRequest): void;
    /**
     * Cancels a matchmaking request.
     */
    cancel(): void;
    /**
     * Cancels a pending invitation to another player.
     * @paramLabel to
     */
    cancelPendingInvite(to: GameKit.GKPlayer): void;
    /**
     * Informs the server that programmatic matchmaking finished.
     * @paramLabel for
     */
    finishMatchmaking(_for: GameKit.GKMatch): void;
    /**
     * Finds the number of players in a player group who recently requested a match. 
     * @paramLabel _
     * @paramLabel withCompletionHandler
     */
    queryPlayerGroupActivity(param1: Swift.Int, withCompletionHandler: (param0: [Swift.Int, Error])=> void): void;
    /**
     * Finds the number of players in a player group who recently requested a match. 
     * @paramLabel _
     */
    queryPlayerGroupActivity(param1: Swift.Int): Swift.Int;
    /**
     * Finds the number of players, across player goups, who recently requested a match.
     * @paramLabel completionHandler
     */
    queryActivity(completionHandler: (param0: [Swift.Int, Error])=> void): void;
    /**
     * Finds the number of players, across player goups, who recently requested a match.
     */
    queryActivity(): Swift.Int;
    /**
     * Enables the matchmaking process to find nearby players through Bluetooth or WiFi (same subnet only).
     * @paramLabel handler
     */
    startBrowsingForNearbyPlayers(handler: (param0: [GameKit.GKPlayer, Swift.Bool])=> void): void;
    /**
     * Stops finding nearby players.
     */
    stopBrowsingForNearbyPlayers(): void;
    constructor();
    /**
     * Enables the matchmaking process to find nearby players through Bluetooth or WiFi (same subnet only).
     * @paramLabel reachableHandler
     */
    startBrowsingForNearbyPlayers(reachableHandler: (param0: [Swift.String, Swift.Bool])=> void): void;
    /**
     * Cancels a pending invitation to another player.
     * @paramLabel toPlayer
     */
    cancelInvite(toPlayer: Swift.String): void;
    /**
     * Initiates a request to find players for a hosted match.
     * @paramLabel forHostedMatchRequest
     * @paramLabel withCompletionHandler
     */
    findPlayers(forHostedMatchRequest: GameKit.GKMatchRequest, withCompletionHandler: (param0: [Swift.String[], Error])=> void): void;
}