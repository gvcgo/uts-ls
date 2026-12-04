import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as CloudKit from 'CloudKit';

export namespace CKRecord{
    /**
     * An object that uniquely identifies a record in a database.
     */
    export class ID extends ObjectiveC.NSObject{
        /**
         * Creates a new record ID with the specified name and zone information.
         * @paramLabel recordName
         */
        constructor(recordName: Swift.String);
        /**
         * The unique name of the record.
         */
        recordName: Swift.String
        /**
         * The ID of the zone that contains the record. 
         */
        zoneID: CloudKit.CKRecordZone.ID
        /**
         * Creates a new record ID with the specified name and zone information.
         * @paramLabel recordName
         * @paramLabel zoneID
         */
        constructor(recordName: Swift.String, zoneID: CloudKit.CKRecordZone.ID);
    }
}