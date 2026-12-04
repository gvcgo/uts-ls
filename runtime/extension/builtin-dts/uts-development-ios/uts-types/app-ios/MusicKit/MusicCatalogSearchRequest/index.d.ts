import * as Swift from 'Swift';
import * as MusicKit from 'MusicKit';

/**
 * A request that your app uses to fetch items from the Apple Music catalog
 
using a search term.
 */
export class MusicCatalogSearchRequest{
    /**
     * Creates a catalog search request for a specified search term
 
and list of catalog searchable types.
     * @paramLabel term
     * @paramLabel types
     */
    constructor(term: Swift.String, types: MusicKit.MusicCatalogSearchable.Type[]);
    /**
     * The search term for the request.
     */
    term: Swift.String
    /**
     * The list of requested catalog searchable types.
     */
    types: MusicKit.MusicCatalogSearchable.Type[]
    /**
     * A limit for the number of items to return
 
in the catalog search response.
     */
    limit: Swift.Int
    /**
     * An offet for the request.
     */
    offset: Swift.Int
    /**
     * A Boolean value that indicates whether to request top search results.
     */
    includeTopResults: Swift.Bool
    /**
     * Fetches items of the requested catalog searchable types that match
 
the search term of the request.
     */
    response(): MusicKit.MusicCatalogSearchResponse;
}