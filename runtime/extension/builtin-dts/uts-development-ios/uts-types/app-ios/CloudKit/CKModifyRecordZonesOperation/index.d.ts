import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as CloudKit from 'CloudKit';

/**
 * An operation that modifies one or more record zones.
 */
export class CKModifyRecordZonesOperation extends CloudKit.CKDatabaseOperation{
    /**
     * Creates an empty modify record zones operation.
     */
    constructor();
    /**
     * The record zones to save to the database.
     */
    recordZonesToSave: CloudKit.CKRecordZone[]
    /**
     * The IDs of the record zones to delete permanently from the database.
     */
    recordZoneIDsToDelete: CloudKit.CKRecordZone.ID[]
    /**
     * The closure to execute after CloudKit modifies all of the record zones.
     */
    modifyRecordZonesCompletionBlock: (param0: [CloudKit.CKRecordZone[], CloudKit.CKRecordZone.ID[], Error])=> void
    /**
     * Creates an empty modify record zones operation.
     * @paramLabel recordZonesToSave
     * @paramLabel recordZoneIDsToDelete
     */
    constructor(recordZonesToSave: CloudKit.CKRecordZone[], recordZoneIDsToDelete: CloudKit.CKRecordZone.ID[]);
    perRecordZoneSaveBlock: (param0: [CloudKit.CKRecordZone.ID, Swift.Result<CloudKit.CKRecordZone, Error>])=> void
    perRecordZoneDeleteBlock: (param0: [CloudKit.CKRecordZone.ID, Swift.Result<void, Error>])=> void
    modifyRecordZonesResultBlock: (param0: (Swift.Result<void, Error>))=> void
}