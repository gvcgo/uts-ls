import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as CloudKit from 'CloudKit';

/**
 * A subscription that generates push notifications when CloudKit modifies records in a database.
 */
export class CKDatabaseSubscription extends CloudKit.CKSubscription{
    /**
     * Creates a database subscription from a serialized instance.
     */
    constructor();
    /**
     * Creates a database subscription from a serialized instance.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * Creates a database subscription from a serialized instance.
     * @paramLabel subscriptionID
     */
    constructor(subscriptionID: Swift.String);
    /**
     * The type of record that the subscription queries.
     */
    recordType: Swift.String
}