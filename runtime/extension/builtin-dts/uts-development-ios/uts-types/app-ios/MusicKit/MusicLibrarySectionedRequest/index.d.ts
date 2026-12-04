import * as Swift from 'Swift';
import * as MusicKit from 'MusicKit';

/**
 * A request that your app uses to fetch items grouped by sections
 
from the user’s music library.
 */
export class MusicLibrarySectionedRequest<SectionType, MusicItemType>{
    /**
     * Creates a request to fetch items grouped by sections from the library.
     */
    constructor<SectionType, MusicItemType>();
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
    filterItems<SectionType, MusicItemType, RelatedMusicItemType>(matching: Swift.KeyPath<MusicItemType.LibraryFilter>, contains: RelatedMusicItemType): void;
    /**
     * Filters items by a specific string.
     * @paramLabel matching
     * @paramLabel contains
     */
    filterItems<SectionType, MusicItemType>(matching: Swift.KeyPath<MusicItemType.LibraryFilter, Swift.String>, contains: Swift.String): void;
    /**
     * Filters items by a specific string.
     * @paramLabel matching
     * @paramLabel contains
     */
    filterItems<SectionType, MusicItemType>(matching: Swift.KeyPath<MusicItemType.LibraryFilter>, contains: Swift.String): void;
    /**
     * Filters items by a specific string.
     * @paramLabel matching
     * @paramLabel equalTo
     */
    filterItems<SectionType, MusicItemType, Value>(matching: Swift.KeyPath<MusicItemType.LibraryFilter, Value>, equalTo: Value): void;
    /**
     * Filters items by a specific string.
     * @paramLabel matching
     * @paramLabel equalTo
     */
    filterItems<SectionType, MusicItemType, Value>(matching: Swift.KeyPath<MusicItemType.LibraryFilter>, equalTo: Value): void;
    /**
     * Filters items by a specific string.
     * @paramLabel matching
     * @paramLabel memberOf
     */
    filterItems<SectionType, MusicItemType, Value>(matching: Swift.KeyPath<MusicItemType.LibraryFilter, Value>, memberOf: Value[]): void;
    /**
     * Filters items by a specific string.
     * @paramLabel matching
     * @paramLabel memberOf
     */
    filterItems<SectionType, MusicItemType, Value>(matching: Swift.KeyPath<MusicItemType.LibraryFilter>, memberOf: Value[]): void;
    /**
     * Filters items by a specific string.
     * @paramLabel text
     */
    filterItems<SectionType, MusicItemType>(text: Swift.String): void;
    /**
     * @paramLabel by
     * @paramLabel ascending
     */
    sortItems<SectionType, MusicItemType, Value>(by: Swift.KeyPath<MusicItemType.LibrarySortProperties, Value>, ascending: Swift.Bool): void;
    /**
     * Filters sections by a specific string.
     * @paramLabel matching
     * @paramLabel contains
     */
    filterSections<SectionType, MusicItemType>(matching: Swift.KeyPath<SectionType.LibraryFilter, Swift.String>, contains: Swift.String): void;
    /**
     * Filters sections by a specific string.
     * @paramLabel matching
     * @paramLabel contains
     */
    filterSections<SectionType, MusicItemType>(matching: Swift.KeyPath<SectionType.LibraryFilter>, contains: Swift.String): void;
    /**
     * Filters sections by a specific string.
     * @paramLabel matching
     * @paramLabel equalTo
     */
    filterSections<SectionType, MusicItemType, Value>(matching: Swift.KeyPath<SectionType.LibraryFilter, Value>, equalTo: Value): void;
    /**
     * Filters sections by a specific string.
     * @paramLabel matching
     * @paramLabel equalTo
     */
    filterSections<SectionType, MusicItemType, Value>(matching: Swift.KeyPath<SectionType.LibraryFilter>, equalTo: Value): void;
    /**
     * Filters sections by a specific string.
     * @paramLabel matching
     * @paramLabel memberOf
     */
    filterSections<SectionType, MusicItemType, Value>(matching: Swift.KeyPath<SectionType.LibraryFilter, Value>, memberOf: Value[]): void;
    /**
     * Filters sections by a specific string.
     * @paramLabel matching
     * @paramLabel memberOf
     */
    filterSections<SectionType, MusicItemType, Value>(matching: Swift.KeyPath<SectionType.LibraryFilter>, memberOf: Value[]): void;
    /**
     * Filters sections by a specific string.
     * @paramLabel text
     */
    filterSections<SectionType, MusicItemType>(text: Swift.String): void;
    /**
     * @paramLabel by
     * @paramLabel ascending
     */
    sortSections<SectionType, MusicItemType, Value>(by: Swift.KeyPath<SectionType.LibrarySortProperties, Value>, ascending: Swift.Bool): void;
    /**
     * Fetches items grouped by sections from the user’s music library.
     */
    response<SectionType, MusicItemType>(): MusicKit.MusicLibrarySectionedResponse<SectionType, MusicItemType>;
}