import * as ObjectiveC from 'ObjectiveC';
import * as MusicKit from 'MusicKit';
import * as ShazamKit from 'ShazamKit';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

/**
 * An object that represents the metadata for a reference signature.
 */
export class SHMediaItem extends ObjectiveC.NSObject{
    /**
     * The Shazam ID for the song.
     */
    shazamID: Swift.String
    /**
     * A title for the media item.
     */
    title: Swift.String
    /**
     * A subtitle for the media item.
     */
    subtitle: Swift.String
    /**
     * The name of the artist for the media item, such as the performer of a song.
     */
    artist: Swift.String
    /**
     * An array of genre names for the media item.
     */
    genres: Swift.String[]
    /**
     * The Apple Music ID for the song.
     */
    appleMusicID: Swift.String
    /**
     * A link to the Apple Music page that contains the full information for the song.
     */
    appleMusicURL: Foundation.URL
    /**
     * A link to the Shazam Music catalog page that contains the full information for the song.
     */
    webURL: Foundation.URL
    /**
     * The URL for artwork for the media item, such as an album cover.
     */
    artworkURL: Foundation.URL
    /**
     * The URL for a video for the media item, such as a music video.
     */
    videoURL: Foundation.URL
    /**
     * A Boolean value that indicates whether the media item contains explicit content.
     */
    explicitContent: Swift.Bool
    /**
     * The International Standard Recording Code (ISRC) for the media item.
     */
    isrc: Swift.String
    /**
     * Requests the media item for the song with the specified Shazam ID.
     * @paramLabel shazamID
     * @paramLabel completionHandler
     */
    static fetch(shazamID: Swift.String, completionHandler: (param0: [ShazamKit.SHMediaItem, Error])=> void): void;
    /**
     * Requests the media item for the song with the specified Shazam ID.
     * @paramLabel shazamID
     */
    static fetch(shazamID: Swift.String): ShazamKit.SHMediaItem;
    /**
     * An array of MusicKit song objects that represent the song.
     */
    songs: MusicKit.Song[]
    /**
     * Creates a media item object with a dictionary of properties and their associated values.
     * @paramLabel properties
     */
    constructor(properties: );
    /**
     * An array of ranges that indicate the frequency skews in the reference signature that this media item describes.
     */
    frequencySkewRanges: Swift.Range<Swift.Float>[]
    /**
     * An array of ranges that indicate the offsets within the reference signature that this media item describes.
     */
    timeRanges: Swift.Range<Swift.Double>[]
}