export * from "./Scope"
export * from "./OpenIDOperation"

import * as ObjectiveC from 'ObjectiveC';
import * as AuthenticationServices from 'AuthenticationServices';

/**
 * The encapsulation of a successful authorization by a controller.
 */
export class ASAuthorization extends ObjectiveC.NSObject{
    /**
     * The provider that created the request that resulted in the successful authorization.
     */
    provider: AuthenticationServices.ASAuthorizationProvider
    /**
     * Information provided about a user after successful authentication.
     */
    credential: AuthenticationServices.ASAuthorizationCredential
}