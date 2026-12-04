import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as AuthenticationServices from 'AuthenticationServices';

/**
 * A view controller that a password manager app uses to extend Password AutoFill.
 */
export class ASCredentialProviderViewController extends UIKit.UIViewController{
    /**
     * The context your credential provider extension uses to provide information to the system.
     */
    extensionContext: AuthenticationServices.ASCredentialProviderExtensionContext
    /**
     * Prepares the interface to display a list of credentials from which the user can select.
     * @paramLabel for
     */
    prepareCredentialList(_for: AuthenticationServices.ASCredentialServiceIdentifier[]): void;
    /**
     * Attempts to provide the user-requested credential with no further user interaction.
     * @paramLabel for
     */
    provideCredentialWithoutUserInteraction(_for: AuthenticationServices.ASPasswordCredentialIdentity): void;
    /**
     * Prepares the interface for a user interaction, like a database login, that enables it to access and return the credential for the given identity.
     * @paramLabel for
     */
    prepareInterfaceToProvideCredential(_for: AuthenticationServices.ASPasswordCredentialIdentity): void;
    /**
     * Prepares the interface to enable the user to configure the extension.
     */
    prepareInterfaceForExtensionConfiguration(): void;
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