import * as Swift from 'Swift';
import * as CloudKit from 'CloudKit';

export namespace CKRecordZone{
    /**
     * The capabilities that a record zone supports.
     */
    export class Capabilities{
        /**
         * Creates a set of capabilities for a record zone.
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.UInt);
        rawValue: Swift.UInt
        /**
         * A capability for fetching only the changed records from a zone.
         */
        static fetchChanges: CloudKit.CKRecordZone.Capabilities
        /**
         * A capability that allows atomic changes of multiple records. 
         */
        static atomic: CloudKit.CKRecordZone.Capabilities
        /**
         * A capability for sharing a specific hierarchy of records.
         */
        static sharing: CloudKit.CKRecordZone.Capabilities
        /**
         * A capability for sharing the entire contents of a record zone.
         */
        static zoneWideSharing: CloudKit.CKRecordZone.Capabilities
    }
}