export * from "./Code"

import * as Swift from 'Swift';
import * as AuthenticationServices from 'AuthenticationServices';
import * as Foundation from 'Foundation';

/**
 * A credential provider extension error.
 */
export class ASExtensionError{
    _nsError: Foundation.NSError
    /**
     * @paramLabel _nsError
     */
    constructor(_nsError: Foundation.NSError);
    /**
     * The domain for a credential provider extension error.
     */
    static errorDomain: Swift.String
    /**
     * The operation failed. 
     */
    static failed: AuthenticationServices.ASExtensionError.Code
    /**
     * The user canceled the operation.
     */
    static userCanceled: AuthenticationServices.ASExtensionError.Code
    /**
     * User interaction is required.
     */
    static userInteractionRequired: AuthenticationServices.ASExtensionError.Code
    /**
     * The credential identity was not found.
     */
    static credentialIdentityNotFound: AuthenticationServices.ASExtensionError.Code
}