export * from "./Code"

import * as Swift from 'Swift';
import * as CallKit from 'CallKit';
import * as Foundation from 'Foundation';

/**
 * Codes for errors that occur during incoming calls.
 */
export class CXErrorCodeIncomingCallError{
    _nsError: Foundation.NSError
    /**
     * @paramLabel _nsError
     */
    constructor(_nsError: Foundation.NSError);
    /**
     * The domain of the error.
     */
    static errorDomain: Swift.String
    /**
     * An unknown error occurred.
     */
    static unknown: CallKit.CXErrorCodeIncomingCallError.Code
    /**
     * The app doesn’t have the entitlement to receive incoming calls. 
     */
    static unentitled: CallKit.CXErrorCodeIncomingCallError.Code
    /**
     * The incoming call UUID already exists. 
     */
    static callUUIDAlreadyExists: CallKit.CXErrorCodeIncomingCallError.Code
    /**
     * The system is filtering the incoming call because Do Not Disturb is active and the incoming caller isn’t a VIP.
     */
    static filteredByDoNotDisturb: CallKit.CXErrorCodeIncomingCallError.Code
    /**
     * The system is filtering the incoming call because the user is blocking it.
     */
    static filteredByBlockList: CallKit.CXErrorCodeIncomingCallError.Code
}