import * as Swift from 'Swift';
import * as ShazamKit from 'ShazamKit';

/**
 * Constants for the media item property names.
 */
export class SHMediaItemProperty{
    /**
     * Creates a property key for the specified property.
     * @paramLabel _
     */
    constructor(param1: Swift.String);
    /**
     * Creates a property key for the specified property.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    /**
     * The key to access the Shazam ID property of a media item.
     */
    static shazamID: ShazamKit.SHMediaItemProperty
    /**
     * The key to access the title property of a media item.
     */
    static title: ShazamKit.SHMediaItemProperty
    /**
     * The key to access the subtitle property of a media item.
     */
    static subtitle: ShazamKit.SHMediaItemProperty
    /**
     * The key to access the artist property of a media item.
     */
    static artist: ShazamKit.SHMediaItemProperty
    /**
     * The key to access the web URL property of a media item.
     */
    static webURL: ShazamKit.SHMediaItemProperty
    /**
     * The key to access the Apple Music ID of a media item.
     */
    static appleMusicID: ShazamKit.SHMediaItemProperty
    /**
     * The key to access the Apple Music URL property of a media item.
     */
    static appleMusicURL: ShazamKit.SHMediaItemProperty
    /**
     * The key to access the artwork URL property of a media item.
     */
    static artworkURL: ShazamKit.SHMediaItemProperty
    /**
     * The key to access the video URL property of a media item.
     */
    static videoURL: ShazamKit.SHMediaItemProperty
    /**
     * The key to access the explicit content property of a media item.
     */
    static explicitContent: ShazamKit.SHMediaItemProperty
    /**
     * The key to access the genres property of a media item.
     */
    static genres: ShazamKit.SHMediaItemProperty
    /**
     * The key to access the International Standard Recording Code (ISRC) property of a media item.
     */
    static ISRC: ShazamKit.SHMediaItemProperty
    /**
     * The key to access the match offset property of a matched media item.
     */
    static matchOffset: ShazamKit.SHMediaItemProperty
    /**
     * The key to access the frequency skew property of a matched media item.
     */
    static frequencySkew: ShazamKit.SHMediaItemProperty
    /**
     * The key to access the time ranges property of a media item.
     */
    static timeRanges: ShazamKit.SHMediaItemProperty
    /**
     * The key to access the frequency skew ranges property of a media item.
     */
    static frequencySkewRanges: ShazamKit.SHMediaItemProperty
}