export * from "./Code"

import * as Swift from 'Swift';
import * as GameKit from 'GameKit';
import * as Foundation from 'Foundation';

/**
 * The error structure used by this framework.
 */
export class GKError{
    _nsError: Foundation.NSError
    /**
     * Initializes an error.
     * @paramLabel _nsError
     */
    constructor(_nsError: Foundation.NSError);
    /**
     * The domain for this error.
     */
    static errorDomain: Swift.String
    /**
     * The system can’t complete the requested operation due to an unknown error.
     */
    static unknown: GameKit.GKError.Code
    /**
     * The system canceled the requested operation or the user disabled it.
     */
    static cancelled: GameKit.GKError.Code
    /**
     * The system can’t complete the requested operation due to an error communicating with the server.
     */
    static communicationsFailure: GameKit.GKError.Code
    /**
     * The system can’t complete the requested operation because the user denied it.
     */
    static userDenied: GameKit.GKError.Code
    /**
     * The system can’t complete the requested operation because the user name or password are incorrect.
     */
    static invalidCredentials: GameKit.GKError.Code
    /**
     * The system can’t complete the requested operation because the system hasn’t authenticated the local player.
     */
    static notAuthenticated: GameKit.GKError.Code
    /**
     * The system can’t complete the requested operation because the local player is already authenticating.
     */
    static authenticationInProgress: GameKit.GKError.Code
    /**
     * The system can’t complete the requested operation because the player is invalid.
     */
    static invalidPlayer: GameKit.GKError.Code
    /**
     * The system can’t complete the requested operation because the system hasn’t set the score.
     */
    static scoreNotSet: GameKit.GKError.Code
    /**
     * The system can’t complete the requested operation because the user disabled this feature in Restrictions.
     */
    static parentalControlsBlocked: GameKit.GKError.Code
    /**
     * The player’s status exceeds the maximum length.
     */
    static playerStatusExceedsMaximumLength: GameKit.GKError.Code
    /**
     * The player’s status is invalid.
     */
    static playerStatusInvalid: GameKit.GKError.Code
    /**
     * The system can’t complete the requested operation because the match request is invalid.
     */
    static matchRequestInvalid: GameKit.GKError.Code
    /**
     * The system can’t complete the requested operation because this feature isn’t available to underage players.
     */
    static underage: GameKit.GKError.Code
    /**
     * The system can’t complete the requested operation because Game Center doesn’t recognize the app.
     */
    static gameUnrecognized: GameKit.GKError.Code
    /**
     * The app doesn’t have Game Center enabled.
     */
    static notSupported: GameKit.GKError.Code
    /**
     * The system can’t complete the requested operation because one or more parameters are invalid.
     */
    static invalidParameter: GameKit.GKError.Code
    /**
     * An unexpected player has connected to a match.
     */
    static unexpectedConnection: GameKit.GKError.Code
    /**
     * The challenge request failed due to invalid challenge data.
     */
    static challengeInvalid: GameKit.GKError.Code
    /**
     * The system can’t complete the requested operation because the match data is too large.
     */
    static turnBasedMatchDataTooLarge: GameKit.GKError.Code
    /**
     * The system can’t complete the requested operation because it exceeds the maximum number of sessions.
     */
    static turnBasedTooManySessions: GameKit.GKError.Code
    /**
     * The system can’t complete the requested operation because the specified participant is invalid.
     */
    static turnBasedInvalidParticipant: GameKit.GKError.Code
    /**
     * The system can’t complete the requested operation because the participant doesn’t have the required turn state.
     */
    static turnBasedInvalidTurn: GameKit.GKError.Code
    /**
     * The system can’t complete the requested operation because the session is in an invalid state.
     */
    static turnBasedInvalidState: GameKit.GKError.Code
    /**
     * The system can’t complete the requested operation because the receiving player has disabled invitations.
     */
    static invitationsDisabled: GameKit.GKError.Code
    /**
     * The system can’t complete the requested operation to retrieve a player’s photo.
     */
    static playerPhotoFailure: GameKit.GKError.Code
    /**
     * The system can’t complete the requested operation because the user hasn’t signed in to iCloud or hasn’t enabled iCloud Drive.
     */
    static ubiquityContainerUnavailable: GameKit.GKError.Code
    /**
     * The system can’t complete the requested operation because the match isn’t connected to other players.
     */
    static matchNotConnected: GameKit.GKError.Code
    /**
     * The properties of the game session request are impossible to fulfill.
     */
    static gameSessionRequestInvalid: GameKit.GKError.Code
    /**
     * The system can’t complete the requested operation because the player is using automatch.
     */
    static restrictedToAutomatch: GameKit.GKError.Code
    /**
     * The system can’t complete the requested operation because the API isn’t available.
     */
    static apiNotAvailable: GameKit.GKError.Code
    /**
     * The system can’t complete the requested operation because the system hasn’t authorized the player.
     */
    static notAuthorized: GameKit.GKError.Code
    /**
     * The system can’t complete the requested operation because the connection timed out.
     */
    static connectionTimeout: GameKit.GKError.Code
    /**
     * The system can’t complete the requested operation because Apple deprecated the API.
     */
    static apiObsolete: GameKit.GKError.Code
    /**
     * The system denies access to the local player’s friends list because the game didn’t provide a reason.
     */
    static friendListDescriptionMissing: GameKit.GKError.Code
    /**
     * The system restricts access to the local player’s friends list.
     */
    static friendListRestricted: GameKit.GKError.Code
    /**
     * The local player denies access to their friends list.
     */
    static friendListDenied: GameKit.GKError.Code
    /**
     * The player can’t send a friend request at this time from this device.
     */
    static friendRequestNotAvailable: GameKit.GKError.Code
}