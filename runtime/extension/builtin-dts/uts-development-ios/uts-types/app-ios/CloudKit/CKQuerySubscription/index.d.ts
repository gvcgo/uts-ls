export * from "./Options"

import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as CloudKit from 'CloudKit';

/**
 * A subscription that generates push notifications when CloudKit modifies records that match a predicate.
 */
export class CKQuerySubscription extends CloudKit.CKSubscription{
    /**
     * Creates a query-based subscription from a serialized instance.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * The matching criteria to apply to records.
     */
    predicate: Foundation.NSPredicate
    /**
     * The ID of the record zone that the subscription queries.
     */
    zoneID: CloudKit.CKRecordZone.ID
    /**
     * Options that define the behavior of the subscription.
     */
    querySubscriptionOptions: CloudKit.CKQuerySubscription.Options
    /**
     * Creates a query-based subscription from a serialized instance.
     * @paramLabel recordType
     * @paramLabel predicate
     * @paramLabel subscriptionID
     * @paramLabel options
     */
    constructor(recordType: Swift.String, predicate: Foundation.NSPredicate, subscriptionID: Swift.String, options: CloudKit.CKQuerySubscription.Options);
    /**
     * The type of record that the subscription queries.
     */
    recordType: Swift.String
}