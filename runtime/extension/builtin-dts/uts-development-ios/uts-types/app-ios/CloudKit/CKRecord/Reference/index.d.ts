import * as ObjectiveC from 'ObjectiveC';
import * as CloudKit from 'CloudKit';

export namespace CKRecord{
    /**
     * A relationship between two records in a record zone.
     */
    export class Reference extends ObjectiveC.NSObject{
        /**
         * Creates a reference object that points to the specified record object.
         * @paramLabel recordID
         * @paramLabel action
         */
        constructor(recordID: CloudKit.CKRecord.ID, action: CloudKit.CKRecord.ReferenceAction);
        /**
         * Creates a reference object that points to the specified record object.
         * @paramLabel record
         * @paramLabel action
         */
        constructor(record: CloudKit.CKRecord, action: CloudKit.CKRecord.ReferenceAction);
        /**
         * The ownership behavior for the records.
         */
        action: CloudKit.CKRecord.ReferenceAction
        /**
         * The ID of the referenced record.
         */
        recordID: CloudKit.CKRecord.ID
    }
}