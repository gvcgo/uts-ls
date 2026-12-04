import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as MediaPlayer from 'MediaPlayer';
import * as Swift from 'Swift';

/**
 * A collection of properties that represents a single item contained in the media library.
 */
export class MPMediaItem extends MediaPlayer.MPMediaEntity{
    /**
     * The persistent identifier for the media item.
     */
    persistentID: Swift.UInt64
    /**
     * The media type of the media item.
     */
    mediaType: MediaPlayer.MPMediaType
    /**
     * The title or name of the media item.
     */
    title: Swift.String
    /**
     * The title of an album, such as 
, rather than the title of an individual song on the album, such as “Crater Dance.”
     */
    albumTitle: Swift.String
    /**
     * The persistent identifier for an album.
     */
    albumPersistentID: Swift.UInt64
    /**
     * The performing artists for a media item — which may vary from the primary artist for the album that a media item belongs to. 
     */
    artist: Swift.String
    /**
     * The persistent identifier for an artist.
     */
    artistPersistentID: Swift.UInt64
    /**
     * The primary performing artist for an album.
     */
    albumArtist: Swift.String
    /**
     * The persistent identifier for the primary performing artist for an album.
     */
    albumArtistPersistentID: Swift.UInt64
    /**
     * The music or film genre of the media item.
     */
    genre: Swift.String
    /**
     * The persistent identifier for a genre.
     */
    genrePersistentID: Swift.UInt64
    /**
     * The musical composer for the media item. 
     */
    composer: Swift.String
    /**
     * The persistent identifier for a composer.
     */
    composerPersistentID: Swift.UInt64
    /**
     * The playback duration of the media item. 
     */
    playbackDuration: Swift.Double
    /**
     * The track number of the media item, for a media item that is part of an album.
     */
    albumTrackNumber: Swift.Int
    /**
     * The number of tracks for the album that contains the media item.
     */
    albumTrackCount: Swift.Int
    /**
     * The disc number of the media item, for a media item that is part of a multidisc album.
     */
    discNumber: Swift.Int
    /**
     * The number of discs for the album that contains the media item.
     */
    discCount: Swift.Int
    /**
     * The artwork image for the media item.
     */
    artwork: MediaPlayer.MPMediaItemArtwork
    /**
     * A Boolean value that indicates whether the media item has explicit (adult) lyrics or language.
     */
    isExplicitItem: Swift.Bool
    /**
     * The lyrics for the media item. 
     */
    lyrics: Swift.String
    /**
     * A Boolean value that indicates whether the media item is part of a compilation.
     */
    isCompilation: Swift.Bool
    /**
     * The date of the media item’s first public release.
     */
    releaseDate: Foundation.Date
    /**
     * The number of musical beats per minute for the media item.
     */
    beatsPerMinute: Swift.Int
    /**
     * Textual information about the media item.
     */
    comments: Swift.String
    /**
     * The URL that points to the media item.
     */
    assetURL: Foundation.URL
    /**
     * A Boolean value that indicates whether the media item is an iCloud Music Library item.
     */
    isCloudItem: Swift.Bool
    /**
     * A Boolean value that indicates whether the media item has a protected asset.
     */
    hasProtectedAsset: Swift.Bool
    /**
     * The title of a podcast, such as 
, rather than the title of an individual episode of a podcast, such as “Episode 12: Another Cold Day at the Pole.”
     */
    podcastTitle: Swift.String
    /**
     * The persistent identifier for an audio podcast. 
     */
    podcastPersistentID: Swift.UInt64
    /**
     * The number of times the user plays the media item. 
     */
    playCount: Swift.Int
    /**
     * The number of times the user skips playing the media item.
     */
    skipCount: Swift.Int
    /**
     * The user-specified rating of the media item.
     */
    rating: Swift.Int
    /**
     * The most recent play date of the media item.
     */
    lastPlayedDate: Foundation.Date
    /**
     * Grouping information for the media item.
     */
    userGrouping: Swift.String
    /**
     * The time of the user’s most recent interaction with the bookmark in the media item.
     */
    bookmarkTime: Swift.Double
    /**
     * The date the user adds the media item to the library.
     */
    dateAdded: Foundation.Date
    /**
     * The nonlibrary identifier for a media item.
     */
    playbackStoreID: Swift.String
    /**
     * A Boolean value that indicates whether the media item is a preorder.
     */
    isPreorder: Swift.Bool
    constructor();
    /**
     * Obtains the persistent identifier key for a specified grouping type.
     * @paramLabel forGroupingType
     */
    static persistentIDProperty(forGroupingType: MediaPlayer.MPMediaGrouping): Swift.String;
    /**
     * Obtains the title key for a specified grouping type.
     * @paramLabel forGroupingType
     */
    static titleProperty(forGroupingType: MediaPlayer.MPMediaGrouping): Swift.String;
}