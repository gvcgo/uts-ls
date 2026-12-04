export * from "./Suggestions"
export * from "./Responses"
export * from "./Suggestion"
export * from "./Item"

import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as CoreSpotlight from 'CoreSpotlight';

/**
 * The query criteria created from a user query string.
 */
export class CSUserQuery extends CoreSpotlight.CSSearchQuery{
    /**
     * @paramLabel userQueryString
     * @paramLabel userQueryContext
     */
    constructor(userQueryString: Swift.String, userQueryContext: CoreSpotlight.CSUserQueryContext);
    /**
     * The number of suggested items found so far.
     */
    foundSuggestionCount: Swift.Int
    /**
     * The block to execute when the query finds a new batch of suggested items.
     */
    foundSuggestionsHandler: (param0: (CoreSpotlight.CSSuggestion[]))=> void
    /**
     * Queries the index for items that match the query object’s specifications.
     */
    start(): void;
    /**
     * Cancels a query operation.
     */
    cancel(): void;
    /**
     * @paramLabel queryString
     * @paramLabel queryContext
     */
    constructor(queryString: Swift.String, queryContext: CoreSpotlight.CSSearchQueryContext);
    /**
     * @paramLabel queryString
     * @paramLabel attributes
     */
    constructor(queryString: Swift.String, attributes: Swift.String[]);
    responses: CoreSpotlight.CSUserQuery.Responses
    suggestions: CoreSpotlight.CSUserQuery.Suggestions
}