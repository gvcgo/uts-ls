import * as Swift from 'Swift';
import * as MusicKit from 'MusicKit';

/**
 * A request that your app uses to fetch items from the Apple Music catalog
 
using a filter.
 */
export class MusicCatalogResourceRequest<MusicItemType>{
    /**
     * Creates a request to fetch items using a filter that matches
 
any value from an array of possible values.
     */
    constructor<MusicItemType>();
    /**
     * Creates a request to fetch items using a filter that matches
 
any value from an array of possible values.
     * @paramLabel matching
     * @paramLabel equalTo
     */
    constructor<MusicItemType, Value>(matching: Swift.KeyPath<MusicItemType.FilterType, Value>, equalTo: Value);
    /**
     * Creates a request to fetch items using a filter that matches
 
any value from an array of possible values.
     * @paramLabel matching
     * @paramLabel memberOf
     */
    constructor<MusicItemType, Value>(matching: Swift.KeyPath<MusicItemType.FilterType, Value>, memberOf: Value[]);
    /**
     * A limit for the number of items to return
 
in the catalog resource response.
     */
    limit: Swift.Int
    /**
     * A list of properties which the resource request will fetch
 
for each music item in the response.
     */
    properties: MusicKit.PartialMusicAsyncProperty<MusicItemType>[]
    /**
     * Fetches items from the Apple Music catalog that match a specific filter.
     */
    response<MusicItemType>(): MusicKit.MusicCatalogResourceResponse<MusicItemType>;
}