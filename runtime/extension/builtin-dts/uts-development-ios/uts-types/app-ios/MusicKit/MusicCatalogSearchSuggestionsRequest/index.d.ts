import * as Swift from 'Swift';
import * as MusicKit from 'MusicKit';

/**
 * A request that your app uses to fetch suggestions from the Apple Music catalog
 
using a search term.
 */
export class MusicCatalogSearchSuggestionsRequest{
    /**
     * Creates a catalog search suggestions request for a specified search term
 
along with a list of types to include when fetching top results.
     * @paramLabel term
     * @paramLabel includingTopResultsOfTypes
     */
    constructor(term: Swift.String, includingTopResultsOfTypes: MusicKit.MusicCatalogSearchable.Type[]);
    /**
     * The search term for the request.
     */
    term: Swift.String
    /**
     * The list of requested types for top results.
     */
    typesForTopResults: MusicKit.MusicCatalogSearchable.Type[]
    /**
     * A limit for the number of items to return
 
in the catalog search suggestions response.
     */
    limit: Swift.Int
    /**
     * Fetches suggestions of the requested catalog searchable types that match
 
the search term of the request.
     */
    response(): MusicKit.MusicCatalogSearchSuggestionsResponse;
}