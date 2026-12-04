import * as ObjectiveC from 'ObjectiveC';
import * as CloudKit from 'CloudKit';

/**
 * A notification that triggers when the contents of a database change.
 */
export class CKDatabaseNotification extends CloudKit.CKNotification{
    /**
     * The type of database.
     */
    databaseScope: CloudKit.CKDatabase.Scope
    /**
     * @paramLabel fromRemoteNotificationDictionary
     */
    constructor(fromRemoteNotificationDictionary: );
}