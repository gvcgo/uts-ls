import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as AuthenticationServices from 'AuthenticationServices';
import * as Swift from 'Swift';

/**
 * An object that you interact with to change an account’s password or to upgrade to Sign in with Apple.
 */
export class ASAccountAuthenticationModificationExtensionContext extends Foundation.NSExtensionContext{
    /**
     * Retrieves the user’s current Sign in with Apple authorization credentials.
     * @paramLabel state
     * @paramLabel nonce
     * @paramLabel completionHandler
     */
    getSignInWithAppleUpgradeAuthorization(state: Swift.String, nonce: Swift.String, completionHandler: (param0: [AuthenticationServices.ASAuthorizationAppleIDCredential, Error])=> void): void;
    /**
     * @paramLabel state
     * @paramLabel nonce
     */
    requestSignInWithAppleUpgradeAuthorization(state: Swift.String, nonce: Swift.String): AuthenticationServices.ASAuthorizationAppleIDCredential;
    /**
     * Completes the process of upgrading an account’s authentication credentials from using passwords to using Sign in with Apple.
     * @paramLabel userInfo
     */
    completeUpgradeToSignInWithApple(userInfo: ): void;
    /**
     * Completes a request to update an account’s authentication credentials from using a weak password to using a strong password.
     * @paramLabel updatedCredential
     * @paramLabel userInfo
     */
    completeChangePasswordRequest(updatedCredential: AuthenticationServices.ASPasswordCredential, userInfo: ): void;
    /**
     * Cancels a request with an error.
     * @paramLabel withError
     */
    cancelRequest(withError: Error): void;
    constructor();
}