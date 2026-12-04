export * from "./Code"

import * as Swift from 'Swift';
import * as AuthenticationServices from 'AuthenticationServices';
import * as Foundation from 'Foundation';

/**
 * Errors that can occur during authorization.
 */
export class ASAuthorizationError{
    _nsError: Foundation.NSError
    /**
     * Initializes a new instance of an error.
     * @paramLabel _nsError
     */
    constructor(_nsError: Foundation.NSError);
    /**
     * The error’s domain.
     */
    static errorDomain: Swift.String
    /**
     * The authorization attempt failed for an unknown reason.
     */
    static unknown: AuthenticationServices.ASAuthorizationError.Code
    /**
     * The user canceled the authorization attempt.
     */
    static canceled: AuthenticationServices.ASAuthorizationError.Code
    /**
     * The authorization request received an invalid response.
     */
    static invalidResponse: AuthenticationServices.ASAuthorizationError.Code
    /**
     * The authorization request wasn’t handled.
     */
    static notHandled: AuthenticationServices.ASAuthorizationError.Code
    /**
     * The authorization attempt failed.
     */
    static failed: AuthenticationServices.ASAuthorizationError.Code
    static notInteractive: AuthenticationServices.ASAuthorizationError.Code
}