import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as CloudKit from 'CloudKit';

/**
 * An operation that fetches database changes.
 */
export class CKFetchDatabaseChangesOperation extends CloudKit.CKDatabaseOperation{
    /**
     * Creates an empty fetch database changes operation.
     */
    constructor();
    /**
     * Creates an empty fetch database changes operation.
     * @paramLabel previousServerChangeToken
     */
    constructor(previousServerChangeToken: CloudKit.CKServerChangeToken);
    /**
     * The server change token.
     */
    previousServerChangeToken: CloudKit.CKServerChangeToken
    /**
     * The maximum number of results that the operation fetches. 
     */
    resultsLimit: Swift.Int
    /**
     * A Boolean value that indicates whether to send repeated requests to the server. 
     */
    fetchAllChanges: Swift.Bool
    /**
     * The closure to execute with a single record zone change.
     */
    recordZoneWithIDChangedBlock: (param0: (CloudKit.CKRecordZone.ID))=> void
    /**
     * The closure to execute when a record zone no longer exists.
     */
    recordZoneWithIDWasDeletedBlock: (param0: (CloudKit.CKRecordZone.ID))=> void
    /**
     * The closure to execute when CloudKit purges a record zone. 
     */
    recordZoneWithIDWasPurgedBlock: (param0: (CloudKit.CKRecordZone.ID))=> void
    /**
     * The closure to execute when a user-invoked account reset deletes a record zone.
     */
    recordZoneWithIDWasDeletedDueToUserEncryptedDataResetBlock: (param0: (CloudKit.CKRecordZone.ID))=> void
    /**
     * The closure to execute when the change token updates.
     */
    changeTokenUpdatedBlock: (param0: (CloudKit.CKServerChangeToken))=> void
    /**
     * The closure to execute when the operation finishes.
     */
    fetchDatabaseChangesCompletionBlock: (param0: [CloudKit.CKServerChangeToken, Swift.Bool, Error])=> void
    fetchDatabaseChangesResultBlock: (param0: (Swift.Result<Error>))=> void
}