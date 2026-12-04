import * as ObjectiveC from 'ObjectiveC';
import * as AuthenticationServices from 'AuthenticationServices';
import * as Swift from 'Swift';

/**
 * A representation of the state of a credential identity store.
 */
export class ASCredentialIdentityStoreState extends ObjectiveC.NSObject{
    /**
     * A Boolean value indicating whether the credential identity store is enabled.
     */
    isEnabled: Swift.Bool
    /**
     * A Boolean value indicating whether the credential identity store supports incremental updates.
     */
    supportsIncrementalUpdates: Swift.Bool
    constructor();
}