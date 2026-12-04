import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as CloudKit from 'CloudKit';

/**
 * An operation for retrieving record zones from a database.
 */
export class CKFetchRecordZonesOperation extends CloudKit.CKDatabaseOperation{
    /**
     * Returns an operation for fetching all record zones in the current database.
     */
    static fetchAllRecordZonesOperation(): CKFetchRecordZonesOperation;
    /**
     * Creates an empty fetch zones operation.
     */
    constructor();
    /**
     * Creates an empty fetch zones operation.
     * @paramLabel recordZoneIDs
     */
    constructor(recordZoneIDs: CloudKit.CKRecordZone.ID[]);
    /**
     * The IDs of the record zones to retrieve. 
     */
    recordZoneIDs: CloudKit.CKRecordZone.ID[]
    /**
     * The closure to execute after CloudKit retrieves all of the record zones.
     */
    fetchRecordZonesCompletionBlock: (param0: [, Error])=> void
    perRecordZoneResultBlock: (param0: [CloudKit.CKRecordZone.ID, Swift.Result<CloudKit.CKRecordZone, Error>])=> void
    fetchRecordZonesResultBlock: (param0: (Swift.Result<void, Error>))=> void
}