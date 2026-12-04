export * from "./SourceOptions"

import * as ObjectiveC from 'ObjectiveC';
import * as CoreSpotlight from 'CoreSpotlight';
import * as Swift from 'Swift';

/**
 * The behavior configuration to use for a search query.
 */
export class CSSearchQueryContext extends ObjectiveC.NSObject{
    /**
     * The attributes the system fetches for the searchable items.
     */
    fetchAttributes: Swift.String[]
    /**
     * The query string used to filter the results.
     */
    filterQueries: Swift.String[]
    /**
     * The language used for the query.
     */
    keyboardLanguage: Swift.String
    /**
     * The query source options to allow or deny Mail messages in the search.
     */
    sourceOptions: CoreSpotlight.CSSearchQueryContext.SourceOptions
    constructor();
}