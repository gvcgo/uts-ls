export * from "./RecordSavePolicy"

import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as CloudKit from 'CloudKit';

/**
 * An operation that modifies one or more records.
 */
export class CKModifyRecordsOperation extends CloudKit.CKDatabaseOperation{
    /**
     * Creates an empty modify records operation.
     */
    constructor();
    /**
     * The records to save to the database.
     */
    recordsToSave: CloudKit.CKRecord[]
    /**
     * The IDs of the records to delete permanently from the database.
     */
    recordIDsToDelete: CloudKit.CKRecord.ID[]
    /**
     * The policy to use when saving changes to records.
     */
    savePolicy: CloudKit.CKModifyRecordsOperation.RecordSavePolicy
    /**
     * A token that tracks local changes to records.
     */
    clientChangeTokenData: Foundation.Data
    /**
     * A Boolean value that indicates whether the entire operation fails when CloudKit can’t update one or more records in a record zone.
     */
    isAtomic: Swift.Bool
    /**
     * The closure to execute with progress information for individual records.
     */
    perRecordProgressBlock: (param0: [CloudKit.CKRecord, Swift.Double])=> void
    /**
     * The closure to execute when CloudKit saves a record.
     */
    perRecordCompletionBlock: (param0: [CloudKit.CKRecord, Error])=> void
    /**
     * The closure to execute after CloudKit modifies all of the records. 
     */
    modifyRecordsCompletionBlock: (param0: [CloudKit.CKRecord[], CloudKit.CKRecord.ID[], Error])=> void
    /**
     * Creates an empty modify records operation.
     * @paramLabel recordsToSave
     * @paramLabel recordIDsToDelete
     */
    constructor(recordsToSave: CloudKit.CKRecord[], recordIDsToDelete: CloudKit.CKRecord.ID[]);
    perRecordSaveBlock: (param0: [CloudKit.CKRecord.ID, Swift.Result<CloudKit.CKRecord, Error>])=> void
    perRecordDeleteBlock: (param0: [CloudKit.CKRecord.ID, Swift.Result<void, Error>])=> void
    modifyRecordsResultBlock: (param0: (Swift.Result<void, Error>))=> void
}