import * as ObjectiveC from 'ObjectiveC';
import * as AuthenticationServices from 'AuthenticationServices';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * An OpenID authorization request that provides single sign-on (SSO) functionality.
 */
export class ASAuthorizationSingleSignOnRequest extends AuthenticationServices.ASAuthorizationOpenIDRequest{
    /**
     * Options that control the authorization process.
     */
    authorizationOptions: Foundation.URLQueryItem[]
    isUserInterfaceEnabled: Swift.Bool
}