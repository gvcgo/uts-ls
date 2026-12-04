export * from "./Code"

import * as Swift from 'Swift';
import * as CryptoTokenKit from 'CryptoTokenKit';
import * as Foundation from 'Foundation';

/**
 * An error specific to the CryptoTokenKit framework.
 */
export class TKError{
    _nsError: Foundation.NSError
    /**
     * @paramLabel _nsError
     */
    constructor(_nsError: Foundation.NSError);
    /**
     * The error domain that the framework uses when issuing errors.
     */
    static errorDomain: Swift.String
    /**
     * The system doesn’t implement the requested functionality.
     */
    static notImplemented: CryptoTokenKit.TKError.Code
    /**
     * The system had a communication error.
     */
    static communicationError: CryptoTokenKit.TKError.Code
    /**
     * The system idenfitied the data as corrupted.
     */
    static corruptedData: CryptoTokenKit.TKError.Code
    /**
     * The user canceled the operation.
     */
    static canceledByUser: CryptoTokenKit.TKError.Code
    /**
     * Authentication failed.
     */
    static authenticationFailed: CryptoTokenKit.TKError.Code
    /**
     * The system didn’t find the object.
     */
    static objectNotFound: CryptoTokenKit.TKError.Code
    /**
     * The system didn’t find the token.
     */
    static tokenNotFound: CryptoTokenKit.TKError.Code
    /**
     * An invalid parameter was provided.
     */
    static badParameter: CryptoTokenKit.TKError.Code
    /**
     * Authentication is needed.
     */
    static authenticationNeeded: CryptoTokenKit.TKError.Code
    static TKErrorAuthenticationFailed: CryptoTokenKit.TKError.Code
    static TKErrorObjectNotFound: CryptoTokenKit.TKError.Code
    static TKErrorTokenNotFound: CryptoTokenKit.TKError.Code
}