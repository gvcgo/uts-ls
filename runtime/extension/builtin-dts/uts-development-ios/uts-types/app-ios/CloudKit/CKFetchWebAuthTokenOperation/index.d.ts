import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as CloudKit from 'CloudKit';

/**
 * An operation that creates an authentication token for use with CloudKit web services.
 */
export class CKFetchWebAuthTokenOperation extends CloudKit.CKDatabaseOperation{
    /**
     * Creates an empty fetch operation.
     */
    constructor();
    /**
     * Creates an empty fetch operation.
     * @paramLabel apiToken
     */
    constructor(apiToken: Swift.String);
    /**
     * The API token that allows access to an app’s container.
     */
    apiToken: Swift.String
    /**
     * The block to execute when the operation finishes.
     */
    fetchWebAuthTokenCompletionBlock: (param0: [Swift.String, Error])=> void
    fetchWebAuthTokenResultBlock: (param0: (Swift.Result<Swift.String, Error>))=> void
}