import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as CloudKit from 'CloudKit';

/**
 * An operation that retrieves unread notifications from a CloudKit container.
 */
export class CKFetchNotificationChangesOperation extends CloudKit.CKOperation{
    /**
     * Creates an operation for fetching notification changes.
     */
    constructor();
    /**
     * Creates an operation for fetching notification changes.
     * @paramLabel previousServerChangeToken
     */
    constructor(previousServerChangeToken: CloudKit.CKServerChangeToken);
    /**
     * The change token from a previous fetch operation.
     */
    previousServerChangeToken: CloudKit.CKServerChangeToken
    /**
     * The maximum number of results to fetch with the operation.
     */
    resultsLimit: Swift.Int
    /**
     * A Boolean value that indicates whether more notifications are available.
     */
    moreComing: Swift.Bool
    /**
     * The block that processes a single push notification.
     */
    notificationChangedBlock: (param0: (CloudKit.CKNotification))=> void
    /**
     * The block that executes after the system fetches all requested notifications. 
     */
    fetchNotificationChangesCompletionBlock: (param0: [CloudKit.CKServerChangeToken, Error])=> void
}