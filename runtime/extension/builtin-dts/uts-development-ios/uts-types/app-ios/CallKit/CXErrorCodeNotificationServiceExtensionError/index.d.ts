export * from "./Code"

import * as Swift from 'Swift';
import * as CallKit from 'CallKit';
import * as Foundation from 'Foundation';

/**
 * Errors that can occur when reporting new, incoming VoIP calls.
 */
export class CXErrorCodeNotificationServiceExtensionError{
    _nsError: Foundation.NSError
    /**
     * Creates a new error object.
     * @paramLabel _nsError
     */
    constructor(_nsError: Foundation.NSError);
    /**
     * The domain for errors associated with incoming VoIP calls from a notification service extension.
     */
    static errorDomain: Swift.String
    /**
     * An error that occurs when there is an unknown problem.
     */
    static unknown: CallKit.CXErrorCodeNotificationServiceExtensionError.Code
    /**
     * An error indicating that an invalid client process reported the incoming call.
     */
    static invalidClientProcess: CallKit.CXErrorCodeNotificationServiceExtensionError.Code
    /**
     * An error indicating that the notification service extension is missing the required filtering entitlement.
     */
    static missingNotificationFilteringEntitlement: CallKit.CXErrorCodeNotificationServiceExtensionError.Code
}