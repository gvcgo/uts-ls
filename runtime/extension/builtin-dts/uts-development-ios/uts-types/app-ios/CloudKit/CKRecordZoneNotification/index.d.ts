import * as ObjectiveC from 'ObjectiveC';
import * as CloudKit from 'CloudKit';

/**
 * A notification that triggers when the contents of a record zone change.
 */
export class CKRecordZoneNotification extends CloudKit.CKNotification{
    /**
     * The ID of the record zone that has changes.
     */
    recordZoneID: CloudKit.CKRecordZone.ID
    /**
     * The type of database for the record zone.
     */
    databaseScope: CloudKit.CKDatabase.Scope
    /**
     * @paramLabel fromRemoteNotificationDictionary
     */
    constructor(fromRemoteNotificationDictionary: );
}