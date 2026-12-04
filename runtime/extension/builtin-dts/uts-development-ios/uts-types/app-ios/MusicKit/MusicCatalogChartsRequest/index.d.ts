import * as Swift from 'Swift';
import * as MusicKit from 'MusicKit';

/**
 * A request that your app uses to fetch the most popular items
 
in the Apple Music catalog.
 */
export class MusicCatalogChartsRequest{
    /**
     * Creates a catalog charts request for a specified genre
 
and list of types to include in the catalog charts response.
     * @paramLabel genre
     * @paramLabel kinds
     * @paramLabel types
     */
    constructor(genre: MusicKit.Genre, kinds: MusicKit.MusicCatalogChartKind[], types: MusicKit.MusicCatalogChartRequestable.Type[]);
    /**
     * The genre for the request.
     */
    genre: MusicKit.Genre
    /**
     * The kinds of requested catalog charts.
     */
    kinds: MusicKit.MusicCatalogChartKind[]
    /**
     * The list of requested types for the catalog charts response.
     */
    types: MusicKit.MusicCatalogChartRequestable.Type[]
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
     * Fetches the most popular items of the requested types that match
 
the genre and kinds for the request.
     */
    response(): MusicKit.MusicCatalogChartsResponse;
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