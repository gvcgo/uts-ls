import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as CloudKit from 'CloudKit';

/**
 * An operation for retrieving records from a database.
 */
export class CKFetchRecordsOperation extends CloudKit.CKDatabaseOperation{
    /**
     * Creates an empty fetch operation.
     */
    constructor();
    /**
     * Creates an empty fetch operation.
     * @paramLabel recordIDs
     */
    constructor(recordIDs: CloudKit.CKRecord.ID[]);
    /**
     * Returns a fetch operation for retrieving the current user record.
     */
    static fetchCurrentUserRecordOperation(): CKFetchRecordsOperation;
    /**
     * The record IDs of the records to fetch.
     */
    recordIDs: CloudKit.CKRecord.ID[]
    /**
     * The closure to execute with progress information for individual records.
     */
    perRecordProgressBlock: (param0: [CloudKit.CKRecord.ID, Swift.Double])=> void
    /**
     * The closure to execute when a record becomes available.
     */
    perRecordCompletionBlock: (param0: [CloudKit.CKRecord, CloudKit.CKRecord.ID, Error])=> void
    /**
     * The closure to execute after CloudKit retrieves all of the records.
     */
    fetchRecordsCompletionBlock: (param0: [, Error])=> void
    /**
     * The fields of the records to fetch.
     */
    desiredKeys: Swift.String[]
    perRecordResultBlock: (param0: [CloudKit.CKRecord.ID, Swift.Result<CloudKit.CKRecord, Error>])=> void
    fetchRecordsResultBlock: (param0: (Swift.Result<void, Error>))=> void
}