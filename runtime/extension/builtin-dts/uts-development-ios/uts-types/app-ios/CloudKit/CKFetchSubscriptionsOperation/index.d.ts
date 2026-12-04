import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as CloudKit from 'CloudKit';

/**
 * An operation for fetching subscriptions. 
 */
export class CKFetchSubscriptionsOperation extends CloudKit.CKDatabaseOperation{
    /**
     * Returns an operation that fetches all of the user’s subscriptions.
     */
    static fetchAllSubscriptionsOperation(): CKFetchSubscriptionsOperation;
    /**
     * Creates an empty fetch subscriptions operation.
     */
    constructor();
    /**
     * Creates an empty fetch subscriptions operation.
     * @paramLabel subscriptionIDs
     */
    constructor(subscriptionIDs: Swift.String[]);
    /**
     * The IDs of the subscriptions to fetch.
     */
    subscriptionIDs: Swift.String[]
    perSubscriptionResultBlock: (param0: [Swift.String, Swift.Result<CloudKit.CKSubscription, Error>])=> void
    /**
     * The block to execute with the fetch results.
     */
    fetchSubscriptionCompletionBlock: (param0: [, Error])=> void
    fetchSubscriptionsResultBlock: (param0: (Swift.Result<void, Error>))=> void
}