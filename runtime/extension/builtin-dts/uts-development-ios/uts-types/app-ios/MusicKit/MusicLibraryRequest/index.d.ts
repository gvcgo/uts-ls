import * as Swift from 'Swift';
import * as MusicKit from 'MusicKit';

/**
 * A request that your app uses to fetch items from the user’s music library.
 */
export class MusicLibraryRequest<MusicItemType>{
    /**
     * Creates a request to fetch items from the library.
     */
    constructor<MusicItemType>();
    /**
     * A limit for the number of items to return in the library response.
     */
    limit: Swift.Int
    /**
     * An offset for the request.
     */
    offset: Swift.Int
    /**
     * A Boolean value that indicates whether the library response
 
should only include items downloaded on the user’s device.
     */
    includeOnlyDownloadedContent: Swift.Bool
    /**
     * Filters items by a specific string.
     * @paramLabel matching
     * @paramLabel contains
     */
    filter<MusicItemType, RelatedMusicItemType>(matching: Swift.KeyPath<MusicItemType.LibraryFilter>, contains: RelatedMusicItemType): void;
    /**
     * Filters items by a specific string.
     * @paramLabel matching
     * @paramLabel contains
     */
    filter<MusicItemType>(matching: Swift.KeyPath<MusicItemType.LibraryFilter, Swift.String>, contains: Swift.String): void;
    /**
     * Filters items by a specific string.
     * @paramLabel matching
     * @paramLabel contains
     */
    filter<MusicItemType>(matching: Swift.KeyPath<MusicItemType.LibraryFilter>, contains: Swift.String): void;
    /**
     * Filters items by a specific string.
     * @paramLabel matching
     * @paramLabel equalTo
     */
    filter<MusicItemType, Value>(matching: Swift.KeyPath<MusicItemType.LibraryFilter, Value>, equalTo: Value): void;
    /**
     * Filters items by a specific string.
     * @paramLabel matching
     * @paramLabel equalTo
     */
    filter<MusicItemType, Value>(matching: Swift.KeyPath<MusicItemType.LibraryFilter>, equalTo: Value): void;
    /**
     * Filters items by a specific string.
     * @paramLabel matching
     * @paramLabel memberOf
     */
    filter<MusicItemType, Value>(matching: Swift.KeyPath<MusicItemType.LibraryFilter, Value>, memberOf: Value[]): void;
    /**
     * Filters items by a specific string.
     * @paramLabel matching
     * @paramLabel memberOf
     */
    filter<MusicItemType, Value>(matching: Swift.KeyPath<MusicItemType.LibraryFilter>, memberOf: Value[]): void;
    /**
     * Filters items by a specific string.
     * @paramLabel text
     */
    filter<MusicItemType>(text: Swift.String): void;
    /**
     * @paramLabel by
     * @paramLabel ascending
     */
    sort<MusicItemType, Value>(by: Swift.KeyPath<MusicItemType.LibrarySortProperties, Value>, ascending: Swift.Bool): void;
    /**
     * Fetches items from the user’s music library.
     */
    response<MusicItemType>(): MusicKit.MusicLibraryResponse<MusicItemType>;
}