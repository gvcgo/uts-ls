import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as MediaPlayer from 'MediaPlayer';

/**
 * A query that specifies a set of media items from the device’s media library using a filter and a grouping type.
 */
export class MPMediaQuery extends ObjectiveC.NSObject{
    /**
     * Initializes a media query with a set of media property predicates.
     * @paramLabel filterPredicates
     */
    constructor(filterPredicates: Swift.Set<MediaPlayer.MPMediaPredicate>);
    /**
     * The media property predicates of the media query.
     */
    filterPredicates: Swift.Set<MediaPlayer.MPMediaPredicate>
    /**
     * Adds a media property predicate to a query.
     * @paramLabel _
     */
    addFilterPredicate(param1: MediaPlayer.MPMediaPredicate): void;
    /**
     * Removes a filter predicate from a query.
     * @paramLabel _
     */
    removeFilterPredicate(param1: MediaPlayer.MPMediaPredicate): void;
    /**
     * An array of media items that match the media query’s predicate.
     */
    items: MediaPlayer.MPMediaItem[]
    /**
     * An array of media item collections whose contained items match the query’s media property predicate.
     */
    collections: MediaPlayer.MPMediaItemCollection[]
    /**
     * The grouping for collections retrieved with the media query.
     */
    groupingType: MediaPlayer.MPMediaGrouping
    /**
     * An array representing the section grouping of the query’s specified media items.
     */
    itemSections: MediaPlayer.MPMediaQuerySection[]
    /**
     * An array representing the section grouping of the query’s specified media item collections.
     */
    collectionSections: MediaPlayer.MPMediaQuerySection[]
    /**
     * Creates a media query that matches music items and that groups and sorts collections by album name.
     */
    static albums(): MediaPlayer.MPMediaQuery;
    /**
     * Creates a media query that matches music items and that groups and sorts collections by artist name.
     */
    static artists(): MediaPlayer.MPMediaQuery;
    /**
     * Creates a media query that matches music items and that groups and sorts collections by song name.
     */
    static songs(): MediaPlayer.MPMediaQuery;
    /**
     * Creates a media query that matches the entire library and that groups and sorts collections by playlist name.
     */
    static playlists(): MediaPlayer.MPMediaQuery;
    /**
     * Creates a media query that matches podcast items and that groups and sorts collections by podcast name.
     */
    static podcasts(): MediaPlayer.MPMediaQuery;
    /**
     * Creates a media query that matches audio book items and that groups and sorts collections by audio book name.
     */
    static audiobooks(): MediaPlayer.MPMediaQuery;
    /**
     * Creates a media query that matches compilation items and that groups and sorts collections by album name.
     */
    static compilations(): MediaPlayer.MPMediaQuery;
    /**
     * Creates a media query that matches all media items and that groups and sorts collections by composer name.
     */
    static composers(): MediaPlayer.MPMediaQuery;
    /**
     * Creates a media query that matches all media items and that groups and sorts collections by genre name.
     */
    static genres(): MediaPlayer.MPMediaQuery;
    /**
     * Initializes a media query with a set of media property predicates.
     */
    constructor();
}