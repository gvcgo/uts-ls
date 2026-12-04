import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as PassKit from 'PassKit';

/**
 * An object that indicates whether there are any payment cards available to add as Wallet passes.
 */
export class PKIssuerProvisioningExtensionStatus extends ObjectiveC.NSObject{
    /**
     * Creates a new extension-handler status object.
     */
    constructor();
    /**
     * A Boolean value that indicates whether adding a card requires an authorization-user-interface extension provided by your app.
     */
    requiresAuthentication: Swift.Bool
    /**
     * A Boolean value that indicates whether a payment card is available to add to an iPhone.
     */
    passEntriesAvailable: Swift.Bool
    /**
     * A Boolean value that indicates whether a payment card is available to add to an Apple Watch.
     */
    remotePassEntriesAvailable: Swift.Bool
}