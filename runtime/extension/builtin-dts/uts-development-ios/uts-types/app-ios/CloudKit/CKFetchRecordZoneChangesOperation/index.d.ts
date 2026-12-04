export * from "./ZoneOptions"
export * from "./ZoneConfiguration"

import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as CloudKit from 'CloudKit';

/**
 * An operation that fetches record zone changes.
 */
export class CKFetchRecordZoneChangesOperation extends CloudKit.CKDatabaseOperation{
    /**
     * Creates an operation for fetching record zone changes.
     */
    constructor();
    /**
     * The IDs of the record zones that contain the records to fetch.
     */
    recordZoneIDs: CloudKit.CKRecordZone.ID[]
    /**
     * A dictionary of configurations for fetching change operations by zone identifier.
     */
    configurationsByRecordZoneID: 
    /**
     * A Boolean value that indicates whether to send repeated requests to the server.
     */
    fetchAllChanges: Swift.Bool
    /**
     * The closure to execute with the contents of a changed record.
     */
    recordChangedBlock: (param0: (CloudKit.CKRecord))=> void
    /**
     * The closure to execute when the change token updates.
     */
    recordZoneChangeTokensUpdatedBlock: (param0: [CloudKit.CKRecordZone.ID, CloudKit.CKServerChangeToken, Foundation.Data])=> void
    /**
     * The closure to execute when a record zone’s fetch finishes.
     */
    recordZoneFetchCompletionBlock: (param0: [CloudKit.CKRecordZone.ID, CloudKit.CKServerChangeToken, Foundation.Data, Swift.Bool, Error])=> void
    /**
     * The closure to execute when the operation finishes.
     */
    fetchRecordZoneChangesCompletionBlock: (param0: (Error))=> void
    /**
     * Creates an operation for fetching record zone changes.
     * @paramLabel recordZoneIDs
     * @paramLabel optionsByRecordZoneID
     */
    constructor(recordZoneIDs: CloudKit.CKRecordZone.ID[], optionsByRecordZoneID: );
    /**
     * Configuration options for each record zone that the operation retrieves.
     */
    optionsByRecordZoneID: 
    /**
     * Creates an operation for fetching record zone changes.
     * @paramLabel recordZoneIDs
     * @paramLabel configurationsByRecordZoneID
     */
    constructor(recordZoneIDs: CloudKit.CKRecordZone.ID[], configurationsByRecordZoneID: );
    /**
     * The closure to execute when a record no longer exists.
     */
    recordWithIDWasDeletedBlock: (param0: [CloudKit.CKRecord.ID, Swift.String])=> void
    recordWasChangedBlock: (param0: [CloudKit.CKRecord.ID, Swift.Result<CloudKit.CKRecord, Error>])=> void
    recordZoneFetchResultBlock: (param0: [CloudKit.CKRecordZone.ID, Swift.Result<Error>])=> void
    fetchRecordZoneChangesResultBlock: (param0: (Swift.Result<void, Error>))=> void
}