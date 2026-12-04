export * from "./Code"

import * as Swift from 'Swift';
import * as WatchConnectivity from 'WatchConnectivity';
import * as Foundation from 'Foundation';

/**
 * A structure that contains Watch Connectivity error information.
 */
export class WCError{
    _nsError: Foundation.NSError
    /**
     * @paramLabel _nsError
     */
    constructor(_nsError: Foundation.NSError);
    /**
     * The domain for errors associated with the Watch Connectivity framework.
     */
    static errorDomain: Swift.String
    /**
     * An error that occurs when there is an unknown problem.
     */
    static genericError: WatchConnectivity.WCError.Code
    /**
     * An error indicating that the current device doesn’t support the use of session objects.
     */
    static sessionNotSupported: WatchConnectivity.WCError.Code
    /**
     * An error indicating that the WatchKit extension doesn’t have a valid extension delegate to process events.
     */
    static sessionMissingDelegate: WatchConnectivity.WCError.Code
    /**
     * An error indicating that the other device doesn’t have an active session.
     */
    static sessionNotActivated: WatchConnectivity.WCError.Code
    /**
     * An error indicating that the current device doesn’t have a paired counterpart.
     */
    static deviceNotPaired: WatchConnectivity.WCError.Code
    /**
     * An error indicating that the Watch app isn’t an installed app on the user’s Apple Watch.
     */
    static watchAppNotInstalled: WatchConnectivity.WCError.Code
    /**
     * An error indicating that the counterpart app isn’t reachable.
     */
    static notReachable: WatchConnectivity.WCError.Code
    /**
     * An error indicating that a parameter is invalid.
     */
    static invalidParameter: WatchConnectivity.WCError.Code
    /**
     * An error indicating an attempt to send an item that exceeds the maximum size limit.
     */
    static payloadTooLarge: WatchConnectivity.WCError.Code
    /**
     * An error indicating that a dictionary contains nonproperty list types. 
     */
    static payloadUnsupportedTypes: WatchConnectivity.WCError.Code
    /**
     * An error that occurs when the system can’t return the reply.
     */
    static messageReplyFailed: WatchConnectivity.WCError.Code
    /**
     * An error that occurs when the counterpart app doesn’t return a reply in time.
     */
    static messageReplyTimedOut: WatchConnectivity.WCError.Code
    /**
     * An error indicating that the system can’t transfer a file because it is inaccessible.
     */
    static fileAccessDenied: WatchConnectivity.WCError.Code
    /**
     * An error that occurs when the system can’t deliver the payload.
     */
    static deliveryFailed: WatchConnectivity.WCError.Code
    /**
     * An error indicating that there isn’t enough space on the receiving side to store the data.
     */
    static insufficientSpace: WatchConnectivity.WCError.Code
    /**
     * An error indicating that the session is inactive.
     */
    static sessionInactive: WatchConnectivity.WCError.Code
    /**
     * An error that occurs when the transfer reaches the timeout limit before it completes.
     */
    static transferTimedOut: WatchConnectivity.WCError.Code
    /**
     * An error indicating that the companion hasn’t installed the app.
     */
    static companionAppNotInstalled: WatchConnectivity.WCError.Code
    /**
     * An error indicating that the app is a watch-only app.
     */
    static watchOnlyApp: WatchConnectivity.WCError.Code
}