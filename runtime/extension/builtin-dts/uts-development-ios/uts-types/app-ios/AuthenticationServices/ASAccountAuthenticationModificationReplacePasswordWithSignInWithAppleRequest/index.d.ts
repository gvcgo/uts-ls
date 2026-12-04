import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as AuthenticationServices from 'AuthenticationServices';

/**
 * A request to upgrade from using a password to using Sign in with Apple.
 */
export class ASAccountAuthenticationModificationReplacePasswordWithSignInWithAppleRequest extends AuthenticationServices.ASAccountAuthenticationModificationRequest{
    /**
     * Creates a request to upgrade from using passwords to using Sign in with Apple.
     * @paramLabel user
     * @paramLabel serviceIdentifier
     * @paramLabel userInfo
     */
    constructor(user: Swift.String, serviceIdentifier: AuthenticationServices.ASCredentialServiceIdentifier, userInfo: );
    /**
     * The user name of the account to upgrade.
     */
    user: Swift.String
    /**
     * An identifier that represents a particular service that the user needs a credential for, like a web site.
     */
    serviceIdentifier: AuthenticationServices.ASCredentialServiceIdentifier
    /**
     * A dictionary that contains values to pass to your account modification extension.
     */
    userInfo: 
    /**
     * Creates a request to upgrade from using passwords to using Sign in with Apple.
     */
    constructor();
}