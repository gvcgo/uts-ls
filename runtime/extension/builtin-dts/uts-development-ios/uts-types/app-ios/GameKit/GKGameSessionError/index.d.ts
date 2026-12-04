export * from "./Code"

import * as Swift from 'Swift';
import * as GameKit from 'GameKit';
import * as Foundation from 'Foundation';

/**
 * Error codes for the 
 domain.
 */
export class GKGameSessionError{
    _nsError: Foundation.NSError
    /**
     * @paramLabel _nsError
     */
    constructor(_nsError: Foundation.NSError);
    static errorDomain: Swift.String
    /**
     * The requested operation could not be completed due to an unknown error.
     */
    static unknown: GameKit.GKGameSessionError.Code
    /**
     * The requested operation could not be completed because you are not signed in to iCloud.
     */
    static notAuthenticated: GameKit.GKGameSessionError.Code
    /**
     * The requested operation could not be completed because the session has been updated on the server, causing a conflict.
     */
    static sessionConflict: GameKit.GKGameSessionError.Code
    /**
     * The requested operation could not be completed because this session has not been shared with other players.
     */
    static sessionNotShared: GameKit.GKGameSessionError.Code
    /**
     * The requested operation could not be completed because the connection to the session was cancelled.
     */
    static connectionCancelledByUser: GameKit.GKGameSessionError.Code
    /**
     * The requested operation could not be completed because the session could not find other players to connect to.
     */
    static connectionFailed: GameKit.GKGameSessionError.Code
    /**
     * The requested operation could not be completed because the session has reached the maximum number of connected players.
     */
    static sessionHasMaxConnectedPlayers: GameKit.GKGameSessionError.Code
    /**
     * The requested operation could not be completed because you are not connected to the session.
     */
    static sendDataNotConnected: GameKit.GKGameSessionError.Code
    /**
     * The requested operation could not be completed because there are no recipients connected to session.
     */
    static sendDataNoRecipients: GameKit.GKGameSessionError.Code
    /**
     * The requested operation could not be completed because one or more players is not reachable.
     */
    static sendDataNotReachable: GameKit.GKGameSessionError.Code
    /**
     * The requested operation could not be completed because you have reached the limits for save data request.
     */
    static sendRateLimitReached: GameKit.GKGameSessionError.Code
    /**
     * The requested operation could not be completed because the iCloud container is invalid.
     */
    static badContainer: GameKit.GKGameSessionError.Code
    /**
     * The requested operation could not be completed because the user's iCloud quota would be exceeded.
     */
    static cloudQuotaExceeded: GameKit.GKGameSessionError.Code
    /**
     * The requested operation could not be completed due to an error communicating with the server.
     */
    static networkFailure: GameKit.GKGameSessionError.Code
    /**
     * The requested operation could not be completed because iCloud Drive has been disabled for the application.
     */
    static cloudDriveDisabled: GameKit.GKGameSessionError.Code
    /**
     * The requested operation could not be completed because the Game Session does not exist or the player is not part of the game session.
     */
    static invalidSession: GameKit.GKGameSessionError.Code
}