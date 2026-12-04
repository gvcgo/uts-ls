import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as CloudKit from 'CloudKit';

/**
 * A subscription that generates push notifications when CloudKit modifies records in a specific record zone.
 */
export class CKRecordZoneSubscription extends CloudKit.CKSubscription{
    /**
     * Creates a zone-based subscription from a serialized instance.
     * @paramLabel zoneID
     */
    constructor(zoneID: CloudKit.CKRecordZone.ID);
    /**
     * Creates a zone-based subscription from a serialized instance.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * The ID of the record zone that the subscription queries.
     */
    zoneID: CloudKit.CKRecordZone.ID
    /**
     * Creates a zone-based subscription from a serialized instance.
     * @paramLabel zoneID
     * @paramLabel subscriptionID
     */
    constructor(zoneID: CloudKit.CKRecordZone.ID, subscriptionID: Swift.String);
    /**
     * The type of record that the subscription queries.
     */
    recordType: Swift.String
}