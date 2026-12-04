export * from "./Code"

import * as Swift from 'Swift';
import * as MediaPlayer from 'MediaPlayer';
import * as Foundation from 'Foundation';

/**
 * A structure that represents a framework error.
 */
export class MPError{
    _nsError: Foundation.NSError
    /**
     * Creates a player error with an error code and user information.
     * @paramLabel _nsError
     */
    constructor(_nsError: Foundation.NSError);
    /**
     * A static string representation of the error domain.
     */
    static errorDomain: Swift.String
    /**
     * The requested operation can’t complete due to an unknown error.
     */
    static unknown: MediaPlayer.MPError.Code
    /**
     * The operation can’t complete because the user doesn’t have permission for the request.
     */
    static permissionDenied: MediaPlayer.MPError.Code
    /**
     * The operation can’t complete because iCloud services aren’t in an enabled state.
     */
    static cloudServiceCapabilityMissing: MediaPlayer.MPError.Code
    /**
     * The operation fails because the device can’t connect to the network.
     */
    static networkConnectionFailed: MediaPlayer.MPError.Code
    /**
     * The operation fails because the system can’t find the requested identifier in the current storefront.
     */
    static notFound: MediaPlayer.MPError.Code
    /**
     * The requested operation fails because the system doesn’t support it.
     */
    static notSupported: MediaPlayer.MPError.Code
    /**
     * The system cancels the requested operation before it completes.
     */
    static cancelled: MediaPlayer.MPError.Code
    /**
     * The requested operation times out.
     */
    static requestTimedOut: MediaPlayer.MPError.Code
}