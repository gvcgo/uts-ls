import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as CloudKit from 'CloudKit';

/**
 * An operation that reports on the changed and deleted records in the specified record zone.
 */
export class CKFetchRecordChangesOperation extends CloudKit.CKDatabaseOperation{
    /**
     * Creates an empty fetch record changes operation.
     */
    constructor();
    /**
     * Creates an empty fetch record changes operation.
     * @paramLabel recordZoneID
     * @paramLabel previousServerChangeToken
     */
    constructor(recordZoneID: CloudKit.CKRecordZone.ID, previousServerChangeToken: CloudKit.CKServerChangeToken);
    /**
     * The ID of the record zone with the records you want to fetch.
     */
    recordZoneID: CloudKit.CKRecordZone.ID
    /**
     * The token that identifies the starting point for retrieving changes. 
     */
    previousServerChangeToken: CloudKit.CKServerChangeToken
    /**
     * The maximum number of changed records to report with this operation object.
     */
    resultsLimit: Swift.Int
    /**
     * The fields to fetch for the requested records.
     */
    desiredKeys: Swift.String[]
    /**
     * The block to execute with the contents of a changed record.
     */
    recordChangedBlock: (param0: (CloudKit.CKRecord))=> void
    /**
     * The block to execute with the ID of a deleted record.
     */
    recordWithIDWasDeletedBlock: (param0: (CloudKit.CKRecord.ID))=> void
    /**
     * A Boolean value that indicates whether more results are available.
     */
    moreComing: Swift.Bool
    /**
     * The block to execute when the system finishes processing all changes.
     */
    fetchRecordChangesCompletionBlock: (param0: [CloudKit.CKServerChangeToken, Foundation.Data, Error])=> void
}