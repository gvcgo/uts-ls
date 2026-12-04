import * as ObjectiveC from 'ObjectiveC';
import * as CoreGraphics from 'CoreGraphics';
import * as Swift from 'Swift';

/**
 * An object that represents an item available to add to as a Wallet pass.
 */
export class PKIssuerProvisioningExtensionPassEntry extends ObjectiveC.NSObject{
    /**
     * A developer-defined value you use to identify the card.
     */
    identifier: Swift.String
    /**
     * A name for the pass that the system displays to the user when they add or select the card.
     */
    title: Swift.String
    /**
     * An image to that the system displays to the user when they add or select the card.
     */
    art: CoreGraphics.CGImage
}