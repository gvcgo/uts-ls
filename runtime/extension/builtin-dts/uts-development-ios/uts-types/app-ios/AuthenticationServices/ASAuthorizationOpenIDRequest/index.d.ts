import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as AuthenticationServices from 'AuthenticationServices';

/**
 * An OpenID authorization request.
 */
export class ASAuthorizationOpenIDRequest extends AuthenticationServices.ASAuthorizationRequest{
    /**
     * The contact information to be requested from the user during authentication.
     */
    requestedScopes: AuthenticationServices.ASAuthorization.Scope[]
    /**
     * Data that’s returned to you unmodified in the corresponding credential after a successful authentication.
     */
    state: Swift.String
    /**
     * A string value to pass to the identity provider.
     */
    nonce: Swift.String
    /**
     * The OpenID authentication operation you want this request to perform.
     */
    requestedOperation: AuthenticationServices.ASAuthorization.OpenIDOperation
}