import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as CoreSpotlight from 'CoreSpotlight';

/**
 * The behavior configuration to use for a user query.
 */
export class CSUserQueryContext extends CoreSpotlight.CSSearchQueryContext{
    /**
     * Initializes and returns a user query object with the current suggestion.
     * @paramLabel currentSuggestion
     */
    constructor(currentSuggestion: CoreSpotlight.CSSuggestion);
    enableRankedResults: Swift.Bool
    maxResultCount: Swift.Int
    /**
     * The maximum number of search suggestions.
     */
    maxSuggestionCount: Swift.Int
    /**
     * Initializes and returns a user query object with the current suggestion.
     */
    constructor();
}