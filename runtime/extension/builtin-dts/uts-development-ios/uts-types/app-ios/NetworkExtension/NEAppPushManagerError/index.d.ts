export * from "./Code"

import * as Swift from 'Swift';
import * as NetworkExtension from 'NetworkExtension';
import * as Foundation from 'Foundation';

/**
 * An error that the push manager encounters.
 */
export class NEAppPushManagerError{
    _nsError: Foundation.NSError
    /**
     * @paramLabel _nsError
     */
    constructor(_nsError: Foundation.NSError);
    /**
     * The error domain string for local push errors.
     */
    static errorDomain: Swift.String
    /**
     * An error that indicates the app push configuration is invalid.
     */
    static configurationInvalid: NetworkExtension.NEAppPushManagerError.Code
    /**
     * An error that indicates the manager hasn’t loaded the app push configuration.
     */
    static configurationNotLoaded: NetworkExtension.NEAppPushManagerError.Code
    /**
     * An error that indicates an internal error in the local push connectivity framework.
     */
    static internalError: NetworkExtension.NEAppPushManagerError.Code
    /**
     * An error that indicates an invalid attempt to perform an operation on an inactive session.
     */
    static inactiveSession: NetworkExtension.NEAppPushManagerError.Code
}