import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as CloudKit from 'CloudKit';

/**
 * An operation that marks push notifications as read by your app.
 */
export class CKMarkNotificationsReadOperation extends CloudKit.CKOperation{
    /**
     * Creates an empty operation.
     */
    constructor();
    /**
     * Creates an empty operation.
     * @paramLabel notificationIDsToMarkRead
     */
    constructor(notificationIDsToMarkRead: CloudKit.CKNotification.ID[]);
    /**
     * The array of notifications to mark as read.
     */
    notificationIDs: CloudKit.CKNotification.ID[]
    /**
     * The block to execute when the operation finishes.
     */
    markNotificationsReadCompletionBlock: (param0: [CloudKit.CKNotification.ID[], Error])=> void
}