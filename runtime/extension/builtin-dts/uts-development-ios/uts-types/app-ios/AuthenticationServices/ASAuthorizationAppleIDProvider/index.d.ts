export * from "./CredentialState"

import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as AuthenticationServices from 'AuthenticationServices';

/**
 * A mechanism for generating requests to authenticate users based on their Apple ID.
 */
export class ASAuthorizationAppleIDProvider extends ObjectiveC.NSObject{
    /**
     * Creates a new Apple ID authorization request.
     */
    createRequest(): AuthenticationServices.ASAuthorizationAppleIDRequest;
    /**
     * Returns the credential state for the given user in a completion handler.
     * @paramLabel forUserID
     * @paramLabel completion
     */
    getCredentialState(forUserID: Swift.String, completion: (param0: [AuthenticationServices.ASAuthorizationAppleIDProvider.CredentialState, Error])=> void): void;
    /**
     * @paramLabel forUserID
     */
    credentialState(forUserID: Swift.String): AuthenticationServices.ASAuthorizationAppleIDProvider.CredentialState;
    constructor();
    /**
     * A notification that indicates the user’s credentials have been revoked and they should be signed out.
     */
    static credentialRevokedNotification: Foundation.NSNotification.Name
}