import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as CloudKit from 'CloudKit';

export namespace CKFetchRecordZoneChangesOperation{
    /**
     * A configuration object that describes the information to fetch from a record zone.
     */
    export class ZoneOptions extends ObjectiveC.NSObject{
        /**
         * The token that identifies the starting point for retrieving changes.
         */
        previousServerChangeToken: CloudKit.CKServerChangeToken
        /**
         * The maximum number of records to fetch from the record zone.
         */
        resultsLimit: Swift.Int
        /**
         * The fields to fetch for the requested records.
         */
        desiredKeys: Swift.String[]
        constructor();
    }
}