export * from "./Cursor"

import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as CloudKit from 'CloudKit';

/**
 * An operation for executing queries in a database.
 */
export class CKQueryOperation extends CloudKit.CKDatabaseOperation{
    /**
     * Creates an empty query operation.
     */
    constructor();
    /**
     * Creates an empty query operation.
     * @paramLabel query
     */
    constructor(query: CloudKit.CKQuery);
    /**
     * Creates an empty query operation.
     * @paramLabel cursor
     */
    constructor(cursor: CloudKit.CKQueryOperation.Cursor);
    /**
     * The query for the search.
     */
    query: CloudKit.CKQuery
    /**
     * The  cursor for continuing the search.
     */
    cursor: CloudKit.CKQueryOperation.Cursor
    /**
     * The ID of the record zone that contains the records to search.
     */
    zoneID: CloudKit.CKRecordZone.ID
    /**
     * The maximum number of records to return at one time.
     */
    resultsLimit: Swift.Int
    /**
     * The closure to execute when a record becomes available.
     */
    recordFetchedBlock: (param0: (CloudKit.CKRecord))=> void
    /**
     * The closure to execute after CloudKit retrieves all of the records.
     */
    queryCompletionBlock: (param0: [CloudKit.CKQueryOperation.Cursor, Error])=> void
    /**
     * A constant value that represents the maximum number of results CloudKit retrieves.
     */
    static maximumResults: Swift.Int
    /**
     * The fields of the records to fetch.
     */
    desiredKeys: Swift.String[]
    recordMatchedBlock: (param0: [CloudKit.CKRecord.ID, Swift.Result<CloudKit.CKRecord, Error>])=> void
    queryResultBlock: (param0: (Swift.Result<Error>))=> void
}