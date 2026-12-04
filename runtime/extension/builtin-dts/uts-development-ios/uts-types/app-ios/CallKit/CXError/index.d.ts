export * from "./Code"

import * as Swift from 'Swift';
import * as CallKit from 'CallKit';
import * as Foundation from 'Foundation';

/**
 * Error codes for the CallKit errors.
 */
export class CXError{
    _nsError: Foundation.NSError
    /**
     * @paramLabel _nsError
     */
    constructor(_nsError: Foundation.NSError);
    /**
     * The domain for CallKit errors.
     */
    static errorDomain: Swift.String
    /**
     * An unknown error occurred.
     */
    static unknownError: CallKit.CXError.Code
    /**
     * The caller doesn’t have the correct entitlement.
     */
    static unentitled: CallKit.CXError.Code
    /**
     * The argument is invalid.
     */
    static invalidArgument: CallKit.CXError.Code
    static missingVoIPBackgroundMode: CallKit.CXError.Code
}