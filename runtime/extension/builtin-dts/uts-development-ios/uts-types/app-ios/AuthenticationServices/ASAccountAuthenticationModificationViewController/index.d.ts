import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as AuthenticationServices from 'AuthenticationServices';

/**
 * A view controller that can upgrade user passwords to strong passwords, or convert accounts to use Sign in with Apple.
 */
export class ASAccountAuthenticationModificationViewController extends UIKit.UIViewController{
    /**
     * The context your account authentication modification extension uses to provide information to the system.
     */
    extensionContext: AuthenticationServices.ASAccountAuthenticationModificationExtensionContext
    /**
     * Converts an account’s authentication mechanism from using passwords to using Sign in with Apple.
     * @paramLabel for
     * @paramLabel existingCredential
     * @paramLabel userInfo
     */
    convertAccountToSignInWithAppleWithoutUserInteraction(_for: AuthenticationServices.ASCredentialServiceIdentifier, existingCredential: AuthenticationServices.ASPasswordCredential, userInfo: ): void;
    /**
     * Prepares the view controller’s interface that displays when converting an account that uses password authentication to use Sign in with Apple.
     * @paramLabel for
     * @paramLabel existingCredential
     * @paramLabel userInfo
     */
    prepareInterfaceToConvertAccountToSignInWithApple(_for: AuthenticationServices.ASCredentialServiceIdentifier, existingCredential: AuthenticationServices.ASPasswordCredential, userInfo: ): void;
    /**
     * Upgrades a user’s weak password to a strong password.
     * @paramLabel for
     * @paramLabel existingCredential
     * @paramLabel newPassword
     * @paramLabel userInfo
     */
    changePasswordWithoutUserInteraction(_for: AuthenticationServices.ASCredentialServiceIdentifier, existingCredential: AuthenticationServices.ASPasswordCredential, newPassword: Swift.String, userInfo: ): void;
    /**
     * Prepares the view controller’s interface that displays when upgrading from a weak password to a strong password.
     * @paramLabel for
     * @paramLabel existingCredential
     * @paramLabel newPassword
     * @paramLabel userInfo
     */
    prepareInterfaceToChangePassword(_for: AuthenticationServices.ASCredentialServiceIdentifier, existingCredential: AuthenticationServices.ASPasswordCredential, newPassword: Swift.String, userInfo: ): void;
    /**
     * Cancels a request that the user initiated.
     */
    cancelRequest(): void;
    /**
     * @paramLabel nibName
     * @paramLabel bundle
     */
    constructor(nibName: Swift.String, bundle: Foundation.Bundle);
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    constructor();
}