export * from "./Results"

import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as CoreSpotlight from 'CoreSpotlight';

/**
 * The criteria to apply when searching previously indexed app content.
 */
export class CSSearchQuery extends ObjectiveC.NSObject{
    /**
     * Initializes and returns a query object with the specified query string and query context.
     * @paramLabel queryString
     * @paramLabel queryContext
     */
    constructor(queryString: Swift.String, queryContext: CoreSpotlight.CSSearchQueryContext);
    /**
     * Initializes and returns a query object with the specified query string and query context.
     * @paramLabel queryString
     * @paramLabel attributes
     */
    constructor(queryString: Swift.String, attributes: Swift.String[]);
    /**
     * A Boolean value that indicates if the system has canceled the query.
     */
    isCancelled: Swift.Bool
    /**
     * The number of items found so far.
     */
    foundItemCount: Swift.Int
    /**
     * The block to execute when the query finds a new batch of matching items.
     */
    foundItemsHandler: (param0: (CoreSpotlight.CSSearchableItem[]))=> void
    /**
     * The block to execute when the query completes.
     */
    completionHandler: (param0: (Error))=> void
    /**
     * An array of data protection classes that correspond to the protection classes associated with the indexed items.
     */
    protectionClasses: Foundation.FileProtectionType[]
    /**
     * Queries the index for items that match the query object’s specifications.
     */
    start(): void;
    /**
     * Cancels a query operation.
     */
    cancel(): void;
    results: CoreSpotlight.CSSearchQuery.Results
}