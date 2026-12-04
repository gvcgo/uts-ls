export * from "./Code"

import * as Swift from 'Swift';
import * as AuthenticationServices from 'AuthenticationServices';
import * as Foundation from 'Foundation';

/**
 * A credential identity store error. 
 */
export class ASCredentialIdentityStoreError{
    _nsError: Foundation.NSError
    /**
     * Creates the error object.
     * @paramLabel _nsError
     */
    constructor(_nsError: Foundation.NSError);
    /**
     * The domain for a credential identity store error.
     */
    static errorDomain: Swift.String
    /**
     * The operation failed due to an internal error.
     */
    static internalError: AuthenticationServices.ASCredentialIdentityStoreError.Code
    /**
     * The operation failed because the credential identity store is disabled.
     */
    static storeDisabled: AuthenticationServices.ASCredentialIdentityStoreError.Code
    /**
     * The operation failed because the credential identity store is busy. 
     */
    static storeBusy: AuthenticationServices.ASCredentialIdentityStoreError.Code
}