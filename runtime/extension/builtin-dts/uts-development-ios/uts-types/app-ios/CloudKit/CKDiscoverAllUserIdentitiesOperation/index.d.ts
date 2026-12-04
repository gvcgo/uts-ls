import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as CloudKit from 'CloudKit';

/**
 * An operation that uses the device’s contacts to search for discoverable iCloud users.
 */
export class CKDiscoverAllUserIdentitiesOperation extends CloudKit.CKOperation{
    /**
     * Creates an operation for searching the device’s contacts.
     */
    constructor();
    /**
     * The closure to execute for each user identity.
     */
    userIdentityDiscoveredBlock: (param0: (CloudKit.CKUserIdentity))=> void
    /**
     * The closure to execute when the operation finishes.
     */
    discoverAllUserIdentitiesCompletionBlock: (param0: (Error))=> void
    discoverAllUserIdentitiesResultBlock: (param0: (Swift.Result<void, Error>))=> void
}