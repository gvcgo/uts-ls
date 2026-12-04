import * as ObjectiveC from 'ObjectiveC';
import * as AuthenticationServices from 'AuthenticationServices';
import * as Swift from 'Swift';

/**
 * An OpenID authorization request that relies on the user’s Apple ID.
 */
export class ASAuthorizationAppleIDRequest extends AuthenticationServices.ASAuthorizationOpenIDRequest{
    /**
     * An identifier associated with the user’s Apple ID.
     */
    user: Swift.String
}