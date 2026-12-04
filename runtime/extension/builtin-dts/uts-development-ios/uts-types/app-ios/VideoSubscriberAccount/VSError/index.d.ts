export * from "./Code"

import * as Swift from 'Swift';
import * as VideoSubscriberAccount from 'VideoSubscriberAccount';
import * as Foundation from 'Foundation';

/**
 * Error information in the framework error domain.
 */
export class VSError{
    _nsError: Foundation.NSError
    /**
     * @paramLabel _nsError
     */
    constructor(_nsError: Foundation.NSError);
    /**
     * A string that contains the error domain.
     */
    static errorDomain: Swift.String
    /**
     * The user hasn’t granted access to their subscription information.
     */
    static accessNotGranted: VideoSubscriberAccount.VSError.Code
    /**
     * The system doesn’t support the user’s subscription provider.
     */
    static unsupportedProvider: VideoSubscriberAccount.VSError.Code
    /**
     * The user canceled the request.
     */
    static userCancelled: VideoSubscriberAccount.VSError.Code
    /**
     * The request failed due to a timeout or unreachable host, but a subsequent attempt might succeed.
     */
    static serviceTemporarilyUnavailable: VideoSubscriberAccount.VSError.Code
    /**
     * The user’s subscription provider didn’t allow the request to proceed. 
     */
    static providerRejected: VideoSubscriberAccount.VSError.Code
    /**
     * The user’s subscription provider rejected the verification token that the app sent with the request.
     */
    static invalidVerificationToken: VideoSubscriberAccount.VSError.Code
    /**
     * The system rejected the request.
     */
    static rejected: VideoSubscriberAccount.VSError.Code
    /**
     * The provider doesn’t support the feature the user requested in the device’s current region.
     */
    static unsupported: VideoSubscriberAccount.VSError.Code
}