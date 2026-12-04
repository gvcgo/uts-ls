import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as CloudKit from 'CloudKit';

export namespace CKFetchRecordZoneChangesOperation{
    /**
     * A configuration object that describes the information to fetch from a record zone.
     */
    export class ZoneConfiguration extends ObjectiveC.NSObject{
        /**
         * The server change token.
         */
        previousServerChangeToken: CloudKit.CKServerChangeToken
        /**
         * The maximum number of records that CloudKit retrieves when fetching zone changes.
         */
        resultsLimit: Swift.Int
        /**
         * Creates a zone configuration with the desired keys and a result limit for updates.
         */
        constructor();
        /**
         * An array of the record keys to retrieve.
         */
        desiredKeys: Swift.String[]
        /**
         * Creates a zone configuration with the desired keys and a result limit for updates.
         * @paramLabel previousServerChangeToken
         * @paramLabel resultsLimit
         * @paramLabel desiredKeys
         */
        constructor(previousServerChangeToken: CloudKit.CKServerChangeToken, resultsLimit: Swift.Int, desiredKeys: Swift.String[]);
    }
}