export * from "./Code"

import * as Swift from 'Swift';
import * as PassKit from 'PassKit';
import * as Foundation from 'Foundation';

/**
 * An error object that PassKit uses when it adds Secure Element passes.
 */
export class PKAddSecureElementPassError{
    _nsError: Foundation.NSError
    /**
     * Creates a Secure Element payment pass error object of the specified type with the specified user information.
     * @paramLabel _nsError
     */
    constructor(_nsError: Foundation.NSError);
    /**
     * The error domain that PassKit uses for errors that relate to adding Secure Element passes.
     */
    static errorDomain: Swift.String
    /**
     * An error that occurs when PassKit cancels the addition of a Secure Element pass due to an unknown failure. 
     */
    static unknownError: PassKit.PKAddSecureElementPassError.Code
    /**
     * An error that occurs when the user cancels the addition of a Secure Element pass.
     */
    static userCanceledError: PassKit.PKAddSecureElementPassError.Code
    /**
     * PassKit is temporarily unable to add Secure Element passes.
     */
    static unavailableError: PassKit.PKAddSecureElementPassError.Code
    /**
     * An error that occurs when they system attempts to add a Secure Element pass using an invalid configuration.
     */
    static invalidConfigurationError: PassKit.PKAddSecureElementPassError.Code
    /**
     * The device doesn’t support adding Secure Element passes.
     */
    static deviceNotSupportedError: PassKit.PKAddSecureElementPassError.Code
    /**
     * The device isn’t ready to add Secure Element passes.
     */
    static deviceNotReadyError: PassKit.PKAddSecureElementPassError.Code
    static osVersionNotSupportedError: PassKit.PKAddSecureElementPassError.Code
}