import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as AuthenticationServices from 'AuthenticationServices';
import * as Swift from 'Swift';

/**
 * A credential that results from a successful Apple ID authentication.
 */
export class ASAuthorizationAppleIDCredential extends ObjectiveC.NSObject{
    /**
     * An identifier for the authenticated user.
     */
    user: Swift.String
    /**
     * An arbitrary string that your app provides to the request that generates the credential.
     */
    state: Swift.String
    /**
     * The contact information the user authorized your app to access.
     */
    authorizedScopes: AuthenticationServices.ASAuthorization.Scope[]
    /**
     * A token that the app uses to interact with the server.
     */
    authorizationCode: Foundation.Data
    /**
     * A JSON Web Token (JWT) that securely communicates information about the user to the app.
     */
    identityToken: Foundation.Data
    /**
     * The user’s email address.
     */
    email: Swift.String
    /**
     * The user’s full name from their Apple ID or a user-submitted value provided from the Sign in with Apple UI.
     */
    fullName: Foundation.PersonNameComponents
    /**
     * A value that indicates whether the user appears to be a real person.
     */
    realUserStatus: AuthenticationServices.ASUserDetectionStatus
}