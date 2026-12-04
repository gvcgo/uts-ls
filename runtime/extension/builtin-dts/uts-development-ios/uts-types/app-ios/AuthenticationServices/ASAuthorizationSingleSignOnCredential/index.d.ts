import * as ObjectiveC from 'ObjectiveC';
import * as AuthenticationServices from 'AuthenticationServices';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

/**
 * A credential that results from a successful single sign-on (SSO) authentication.
 */
export class ASAuthorizationSingleSignOnCredential extends ObjectiveC.NSObject{
    /**
     * An arbitrary string that your app provided to the request that generated this credential.
     */
    state: Swift.String
    /**
     * An access token used to get an identity token.
     */
    accessToken: Foundation.Data
    /**
     * A JSON Web Token (JWT) that securely communicates information about the user to your app.
     */
    identityToken: Foundation.Data
    /**
     * The contact information the user authorized your app to access.
     */
    authorizedScopes: AuthenticationServices.ASAuthorization.Scope[]
    /**
     * The complete response authentication, including technology-specific values.
     */
    authenticatedResponse: Foundation.HTTPURLResponse
}