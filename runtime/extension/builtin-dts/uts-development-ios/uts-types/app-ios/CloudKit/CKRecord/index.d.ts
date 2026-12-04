export * from "./SystemFieldKey"
export * from "./SystemType"
export * from "./Reference"
export * from "./ReferenceAction"
export * from "./ID"

import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as CloudKit from 'CloudKit';

/**
 * A collection of key-value pairs that store your app’s data.
 */
export class CKRecord extends ObjectiveC.NSObject{
    /**
     * The unique ID of the record.
     */
    recordID: CloudKit.CKRecord.ID
    /**
     * The server change token for the record.
     */
    recordChangeTag: Swift.String
    /**
     * The ID of the user who creates the record.
     */
    creatorUserRecordID: CloudKit.CKRecord.ID
    /**
     * The time when CloudKit first saves the record to the server.
     */
    creationDate: Foundation.Date
    /**
     * The ID of the user who most recently modified the record.
     */
    lastModifiedUserRecordID: CloudKit.CKRecord.ID
    /**
     * The most recent time that CloudKit saved the record to the server.
     */
    modificationDate: Foundation.Date
    /**
     * Returns an array of strings to use for full-text searches of the field’s string-based values. 
     */
    allTokens(): Swift.String[];
    /**
     * Encodes the record’s system fields using the specified archiver. 
     * @paramLabel with
     */
    encodeSystemFields(_with: Foundation.NSCoder): void;
    /**
     * A reference to the share object that determines the share status of the record. 
     */
    share: CloudKit.CKRecord.Reference
    /**
     * A reference to the record’s parent record.
     */
    parent: CloudKit.CKRecord.Reference
    /**
     * Creates and sets a reference object for a parent from the parent’s record ID.
     * @paramLabel _
     */
    setParent(param1: CloudKit.CKRecord): void;
    /**
     * Creates and sets a reference object for a parent from the parent’s record ID.
     * @paramLabel _
     */
    setParent(param1: CloudKit.CKRecord.ID): void;
    /**
     * An object that manages the record’s encrypted key-value pairs.
     */
    encryptedValues: CloudKit.CKRecordKeyValueSetting
    /**
     * Returns an iterator of the record’s key-value pairs.
     */
    makeIterator(): CloudKit.CKRecordKeyValueIterator;
    /**
     * Creates a record in the specified zone.
     * @paramLabel recordType
     * @paramLabel zoneID
     */
    constructor(recordType: Swift.String, zoneID: CloudKit.CKRecordZone.ID);
    /**
     * Creates a record in the specified zone.
     * @paramLabel recordType
     * @paramLabel recordID
     */
    constructor(recordType: Swift.String, recordID: CloudKit.CKRecord.ID);
    /**
     * The value that your app defines to identify the type of record.
     */
    recordType: Swift.String
    /**
     * Returns the object that the record stores for the specified key.
     * @paramLabel forKey
     */
    object(forKey: Swift.String): CloudKit.__CKRecordObjCValue;
    /**
     * Stores an object in the record using the specified key.
     * @paramLabel _
     * @paramLabel forKey
     */
    setObject(param1: CloudKit.__CKRecordObjCValue, forKey: Swift.String): void;
    /**
     * Returns an array of the record’s keys.
     */
    allKeys(): Swift.String[];
    /**
     * Returns an array of keys with recent changes to their values.
     */
    changedKeys(): Swift.String[];
}