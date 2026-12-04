import * as Swift from 'Swift';
import * as CloudKit from 'CloudKit';

/**
 * A protocol for managing the key-value pairs of a CloudKit record.
 */
export interface CKRecordKeyValueSetting<CKRecordKeyValueSetting> extends NSObjectProtocol{
    /**
     * Returns the object that the record stores for the specified key.
     * @paramLabel forKey
     */
    object<CKRecordKeyValueSetting>(forKey: Swift.String): CloudKit.__CKRecordObjCValue;
    /**
     * Stores an object in the record using the specified key.
     * @paramLabel _
     * @paramLabel forKey
     */
    setObject<CKRecordKeyValueSetting>(param1: CloudKit.__CKRecordObjCValue, forKey: Swift.String): void;
    /**
     * Returns an array of the record’s keys.
     */
    allKeys<CKRecordKeyValueSetting>(): Swift.String[];
    /**
     * Returns an array of keys with recent changes to their values.
     */
    changedKeys<CKRecordKeyValueSetting>(): Swift.String[];
}