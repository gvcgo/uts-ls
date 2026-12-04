import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as AVFoundation from 'AVFoundation';

/**
 * An asset that represents media at a local or remote URL.
 */
export class AVURLAsset extends AVFoundation.AVAsset{
    /**
     * Returns an array of the file types the asset supports.
     */
    static audiovisualTypes(): AVFoundation.AVFileType[];
    /**
     * Returns an array of the MIME types the asset supports.
     */
    static audiovisualMIMETypes(): Swift.String[];
    /**
     * Returns a Boolean value that indicates whether the asset is playable with the specified codecs and container type.
     * @paramLabel _
     */
    static isPlayableExtendedMIMEType(param1: Swift.String): Swift.Bool;
    /**
     * Creates an asset that models the media resource at the specified URL.
     * @paramLabel url
     * @paramLabel options
     */
    constructor(url: Foundation.URL, options: );
    /**
     * A URL to the asset’s media.
     */
    url: Foundation.URL
    /**
     * A session identifier that the asset sends in HTTP requests that it makes.
     */
    httpSessionIdentifier: Foundation.UUID
    /**
     * Creates an asset that models the media resource at the specified URL.
     * @paramLabel url
     */
    constructor(url: Foundation.URL);
    /**
     * The resource loader for the asset.
     */
    resourceLoader: AVFoundation.AVAssetResourceLoader
    /**
     * The asset’s associated asset cache, if it exists.
     */
    assetCache: AVFoundation.AVAssetCache
    /**
     * Returns an asset track from which you can insert any time range into a given composition track.
     * @paramLabel for
     */
    compatibleTrack(_for: AVFoundation.AVCompositionTrack): AVFoundation.AVAssetTrack;
    /**
     * Loads an asset track from which you can insert any time range into the composition track.
     * @paramLabel for
     * @paramLabel completionHandler
     */
    findCompatibleTrack(_for: AVFoundation.AVCompositionTrack, completionHandler: (param0: [AVFoundation.AVAssetTrack, Error])=> void): void;
    /**
     * Loads an asset track from which you can insert any time range into the composition track.
     * @paramLabel for
     */
    findCompatibleTrack(_for: AVFoundation.AVCompositionTrack): AVFoundation.AVAssetTrack;
    /**
     * An array of variants that an asset contains.
     */
    variants: AVFoundation.AVAssetVariant[]
    /**
     * A Boolean value that indicates whether you can add this asset as a content key recipient to a content key session.
     */
    mayRequireContentKeysForMediaDataProcessing: Swift.Bool
}