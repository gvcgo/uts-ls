import * as Swift from 'Swift';
import * as MusicKit from 'MusicKit';

/**
 * A request that your app uses to fetch items from user’s library
 
using a search term.
 */
export class MusicLibrarySearchRequest{
    /**
     * Creates a library search request for a specified search term
 
and list of library searchable types.
     * @paramLabel term
     * @paramLabel types
     */
    constructor(term: Swift.String, types: MusicKit.MusicLibrarySearchable.Type[]);
    /**
     * The search term for the request.
     */
    term: Swift.String
    /**
     * The list of requested library searchable types.
     */
    types: MusicKit.MusicLibrarySearchable.Type[]
    /**
     * A Boolean value that indicates whether to request top search results.
     */
    includeTopResults: Swift.Bool
    /**
     * A limit for the number of items to return
 
in the library search response.
     */
    limit: Swift.Int
    /**
     * Fetches items of the requested library searchable types that match
 
the search term of the request.
     */
    response(): MusicKit.MusicLibrarySearchResponse;
    /**
     * Hashes the essential components of this value by feeding them into the
 
given hasher.
     * @paramLabel into
     */
    hash(into: Swift.Hasher): void;
    /**
     * The hash value.
     */
    hashValue: Swift.Int
}