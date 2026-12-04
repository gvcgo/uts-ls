import * as ObjectiveC from 'ObjectiveC';
import * as CoreGraphics from 'CoreGraphics';
import * as Swift from 'Swift';
import * as PassKit from 'PassKit';

/**
 * An object that represents a payment card available to add as a payment pass.
 */
export class PKIssuerProvisioningExtensionPaymentPassEntry extends PassKit.PKIssuerProvisioningExtensionPassEntry{
    /**
     * Creates a new entry for a payment pass that a user adds to Wallet.
     * @paramLabel identifier
     * @paramLabel title
     * @paramLabel art
     * @paramLabel addRequestConfiguration
     */
    constructor(identifier: Swift.String, title: Swift.String, art: CoreGraphics.CGImage, addRequestConfiguration: PassKit.PKAddPaymentPassRequestConfiguration);
    /**
     * The configuration that the system uses to add a payment pass.
     */
    addRequestConfiguration: PassKit.PKAddPaymentPassRequestConfiguration
}