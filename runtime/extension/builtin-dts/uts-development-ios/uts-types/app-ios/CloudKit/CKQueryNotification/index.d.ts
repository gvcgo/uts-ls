export * from "./Reason"

import * as ObjectiveC from 'ObjectiveC';
import * as CloudKit from 'CloudKit';

/**
 * A notification that triggers when a record that matches the subscription’s predicate changes.
 */
export class CKQueryNotification extends CloudKit.CKNotification{
    /**
     * The event that triggers the push notification.
     */
    queryNotificationReason: CloudKit.CKQueryNotification.Reason
    /**
     * A dictionary of fields that have changes. 
     */
    recordFields: 
    /**
     * The ID of the record that CloudKit creates, updates, or deletes.
     */
    recordID: CloudKit.CKRecord.ID
    /**
     * The type of database for the record zone.
     */
    databaseScope: CloudKit.CKDatabase.Scope
    /**
     * @paramLabel fromRemoteNotificationDictionary
     */
    constructor(fromRemoteNotificationDictionary: );
}