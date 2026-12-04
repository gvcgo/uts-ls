import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as CloudKit from 'CloudKit';

/**
 * An operation for modifying one or more subscriptions.
 */
export class CKModifySubscriptionsOperation extends CloudKit.CKDatabaseOperation{
    /**
     * Creates an empty modify subscriptions operation.
     */
    constructor();
    /**
     * The subscriptions to save to the database.
     */
    subscriptionsToSave: CloudKit.CKSubscription[]
    /**
     * Creates an empty modify subscriptions operation.
     * @paramLabel subscriptionsToSave
     * @paramLabel subscriptionIDsToDelete
     */
    constructor(subscriptionsToSave: CloudKit.CKSubscription[], subscriptionIDsToDelete: Swift.String[]);
    /**
     * The IDs of the subscriptions that you want to delete.
     */
    subscriptionIDsToDelete: Swift.String[]
    perSubscriptionSaveBlock: (param0: [Swift.String, Swift.Result<CloudKit.CKSubscription, Error>])=> void
    perSubscriptionDeleteBlock: (param0: [Swift.String, Swift.Result<void, Error>])=> void
    /**
     * The closure to execute after the operation modifies the subscriptions.
     */
    modifySubscriptionsCompletionBlock: (param0: [CloudKit.CKSubscription[], Swift.String[], Error])=> void
    modifySubscriptionsResultBlock: (param0: (Swift.Result<void, Error>))=> void
}