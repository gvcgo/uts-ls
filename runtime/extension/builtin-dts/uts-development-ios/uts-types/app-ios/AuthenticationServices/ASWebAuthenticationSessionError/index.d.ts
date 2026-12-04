export * from "./Code"

import * as Swift from 'Swift';
import * as AuthenticationServices from 'AuthenticationServices';
import * as Foundation from 'Foundation';

/**
 * Errors that a web authentication session can generate.
 */
export class ASWebAuthenticationSessionError{
    _nsError: Foundation.NSError
    /**
     * Creates a new error with error code and user-supplied information.
     * @paramLabel _nsError
     */
    constructor(_nsError: Foundation.NSError);
    /**
     * The error domain for the web authentication session error.
     */
    static errorDomain: Swift.String
    /**
     * The login has been canceled.
     */
    static canceledLogin: AuthenticationServices.ASWebAuthenticationSessionError.Code
    /**
     * A context wasn’t provided.
     */
    static presentationContextNotProvided: AuthenticationServices.ASWebAuthenticationSessionError.Code
    /**
     * The context was invalid.
     */
    static presentationContextInvalid: AuthenticationServices.ASWebAuthenticationSessionError.Code
}