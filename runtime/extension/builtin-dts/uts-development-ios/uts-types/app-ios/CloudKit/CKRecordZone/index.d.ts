export * from "./ID"
export * from "./Capabilities"

import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as CloudKit from 'CloudKit';

/**
 * A database partition that contains related records.
 */
export class CKRecordZone extends ObjectiveC.NSObject{
    static default(): CloudKit.CKRecordZone;
    /**
     * Creates a record zone object with the specified zone ID.
     * @paramLabel zoneName
     */
    constructor(zoneName: Swift.String);
    /**
     * Creates a record zone object with the specified zone ID.
     * @paramLabel zoneID
     */
    constructor(zoneID: CloudKit.CKRecordZone.ID);
    /**
     * The unique ID of the zone. 
     */
    zoneID: CloudKit.CKRecordZone.ID
    /**
     * The capabilities that the zone supports.
     */
    capabilities: CloudKit.CKRecordZone.Capabilities
    /**
     * A reference to the record zone’s share record.
     */
    share: CloudKit.CKRecord.Reference
}