import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as PassKit from 'PassKit';

/**
 * An abstract superclass for an app extension to add a payment card to Wallet.
 */
export class PKIssuerProvisioningExtensionHandler extends ObjectiveC.NSObject{
    /**
     * Reports the status of your Wallet extension.
     * @paramLabel completion
     */
    status(completion: (param0: (PassKit.PKIssuerProvisioningExtensionStatus))=> void): void;
    /**
     * Reports the status of your Wallet extension.
     */
    status(): PassKit.PKIssuerProvisioningExtensionStatus;
    /**
     * Reports the list of passes available to add to an iPhone.
     * @paramLabel completion
     */
    passEntries(completion: (param0: (PassKit.PKIssuerProvisioningExtensionPassEntry[]))=> void): void;
    /**
     * Reports the list of passes available to add to an iPhone.
     */
    passEntries(): PassKit.PKIssuerProvisioningExtensionPassEntry[];
    /**
     * Reports the list of passes available to add to an Apple Watch.
     * @paramLabel completion
     */
    remotePassEntries(completion: (param0: (PassKit.PKIssuerProvisioningExtensionPassEntry[]))=> void): void;
    /**
     * Reports the list of passes available to add to an Apple Watch.
     */
    remotePassEntries(): PassKit.PKIssuerProvisioningExtensionPassEntry[];
    /**
     * Creates an object with the data the system needs to add a card to Apple Pay.
     * @paramLabel _
     * @paramLabel configuration
     * @paramLabel certificateChain
     * @paramLabel nonce
     * @paramLabel nonceSignature
     * @paramLabel completionHandler
     */
    generateAddPaymentPassRequestForPassEntryWithIdentifier(param1: Swift.String, configuration: PassKit.PKAddPaymentPassRequestConfiguration, certificateChain: Foundation.Data[], nonce: Foundation.Data, nonceSignature: Foundation.Data, completionHandler: (param0: (PassKit.PKAddPaymentPassRequest))=> void): void;
    /**
     * Creates an object with the data the system needs to add a card to Apple Pay.
     * @paramLabel _
     * @paramLabel configuration
     * @paramLabel certificateChain
     * @paramLabel nonce
     * @paramLabel nonceSignature
     */
    generateAddPaymentPassRequestForPassEntryWithIdentifier(param1: Swift.String, configuration: PassKit.PKAddPaymentPassRequestConfiguration, certificateChain: Foundation.Data[], nonce: Foundation.Data, nonceSignature: Foundation.Data): PassKit.PKAddPaymentPassRequest;
    constructor();
}