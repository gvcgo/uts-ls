export * from "./Code"

import * as Swift from 'Swift';
import * as NearbyInteraction from 'NearbyInteraction';
import * as Foundation from 'Foundation';

/**
 * An error Nearby Interaction reports.
 */
export class NIError{
    _nsError: Foundation.NSError
    /**
     * Initializes an error.
     * @paramLabel _nsError
     */
    constructor(_nsError: Foundation.NSError);
    /**
     * A string that indicates the error domain in Core Foundation.
     */
    static errorDomain: Swift.String
    /**
     * An error code that indicates that the framework doesn't support the device platform.
     */
    static unsupportedPlatform: NearbyInteraction.NIError.Code
    /**
     * An error code that indicates that the nearby-interaction configuration isn't valid.
     */
    static invalidConfiguration: NearbyInteraction.NIError.Code
    /**
     * An error code that indicates that the session failed.
     */
    static sessionFailed: NearbyInteraction.NIError.Code
    /**
     * An error code that indicates that the framework timed out the session.
     */
    static resourceUsageTimeout: NearbyInteraction.NIError.Code
    /**
     * An error code that indicates that the app reached the maximum number of sessions.
     */
    static activeSessionsLimitExceeded: NearbyInteraction.NIError.Code
    /**
     * An error code that indicates that the user declined the request to share their relative position with nearby devices.
     */
    static userDidNotAllow: NearbyInteraction.NIError.Code
    /**
     * An error that indicates the framework can't begin visual assistance.
     */
    static invalidARConfiguration: NearbyInteraction.NIError.Code
    /**
     * An error that indicates the peer Bluetooth accessory is not connected or paired.
     */
    static accessoryPeerDeviceUnavailable: NearbyInteraction.NIError.Code
}