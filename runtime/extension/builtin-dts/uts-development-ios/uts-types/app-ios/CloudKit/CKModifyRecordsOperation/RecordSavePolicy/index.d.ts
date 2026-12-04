export namespace CKModifyRecordsOperation{
    /**
     * Constants that indicate which policy to apply when saving records.
     */
    export enum RecordSavePolicy{
        ifServerRecordUnchanged,
        changedKeys,
        allKeys,
    }
}