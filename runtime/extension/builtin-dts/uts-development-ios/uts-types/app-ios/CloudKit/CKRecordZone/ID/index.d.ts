import * as ObjectiveC from 'ObjectiveC';
import * as CloudKit from 'CloudKit';
import * as Swift from 'Swift';

export namespace CKRecordZone{
    /**
     * An object that uniquely identifies a record zone in a database.
     */
    export class ID extends ObjectiveC.NSObject{
        /**
         * The unique name of the record zone.
         */
        zoneName: Swift.String
        /**
         * The ID of the user who owns the record zone.
         */
        ownerName: Swift.String
        /**
         * Creates a record zone ID with the specified name and owner.
         * @paramLabel zoneName
         * @paramLabel ownerName
         */
        constructor(zoneName: Swift.String, ownerName: Swift.String);
        /**
         * Creates a record zone ID with the specified name and owner.
         * @paramLabel zoneName
         * @paramLabel ownerName
         */
        constructor(zoneName: Swift.String, ownerName: Swift.String);
        /**
         * The default zone ID.
         */
        static default: CloudKit.CKRecordZone.ID
        /**
         * The name of the default zone.
         */
        static defaultZoneName: Swift.String
    }
}