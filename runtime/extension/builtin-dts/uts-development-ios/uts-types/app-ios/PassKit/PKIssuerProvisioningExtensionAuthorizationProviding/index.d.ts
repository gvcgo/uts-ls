import * as PassKit from 'PassKit';

/**
 * An abstract superclass for a UI app extension to authorize a user to add a payment card to Wallet.
 */
export interface PKIssuerProvisioningExtensionAuthorizationProviding<PKIssuerProvisioningExtensionAuthorizationProviding> extends NSObjectProtocol{
    /**
     * A completion handler the system calls to find the result of authorizing the addition of the payment card.
     */
    completionHandler: (param0: (PassKit.PKIssuerProvisioningExtensionAuthorizationResult))=> void
}