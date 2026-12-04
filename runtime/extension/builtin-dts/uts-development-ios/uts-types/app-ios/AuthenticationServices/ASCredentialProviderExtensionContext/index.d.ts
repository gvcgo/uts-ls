import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as AuthenticationServices from 'AuthenticationServices';

/**
 * A mechanism that credential provider extensions use to communicate with the system.
 */
export class ASCredentialProviderExtensionContext extends Foundation.NSExtensionContext{
    /**
     * Provides the user-selected credential.
     * @paramLabel withSelectedCredential
     * @paramLabel completionHandler
     */
    completeRequest(withSelectedCredential: AuthenticationServices.ASPasswordCredential, completionHandler: (param0: (Swift.Bool))=> void): void;
    /**
     * Completes the request to configure the extension.
     */
    completeExtensionConfigurationRequest(): void;
    /**
     * Cancels the request.
     * @paramLabel withError
     */
    cancelRequest(withError: Error): void;
    constructor();
}