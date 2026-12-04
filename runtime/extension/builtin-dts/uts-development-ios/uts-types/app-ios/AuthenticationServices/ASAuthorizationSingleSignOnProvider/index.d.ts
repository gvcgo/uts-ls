import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as AuthenticationServices from 'AuthenticationServices';

/**
 * A mechanism for generating requests to authenticate users with third-party providers.
 */
export class ASAuthorizationSingleSignOnProvider extends ObjectiveC.NSObject{
    /**
     * Creates a single sign-on (SSO) authorization provider.
     * @paramLabel identityProvider
     */
    constructor(identityProvider: Foundation.URL);
    /**
     * Creates a single sign-on (SSO) authorization request.
     */
    createRequest(): AuthenticationServices.ASAuthorizationSingleSignOnRequest;
    /**
     * The URL of the identity provider.
     */
    url: Foundation.URL
    /**
     * A Boolean value that indicates if the provider is capable of performing authorization within a given configuration.
     */
    canPerformAuthorization: Swift.Bool
}