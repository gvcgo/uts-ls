import * as ObjectiveC from 'ObjectiveC';
import * as CoreMedia from 'CoreMedia';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as CoreFoundation from 'CoreFoundation';
import * as AVFoundation from 'AVFoundation';

/**
 * An object that combines and arranges media from multiple assets into a single composite asset that you can play or process.
 */
export class AVComposition extends AVFoundation.AVAsset{
    /**
     * The tracks that a composition contains.
     */
    tracks: AVFoundation.AVCompositionTrack[]
    /**
     * The authored size of the visual portion of the composition.
     */
    naturalSize: CoreFoundation.CGSize
    /**
     * The options you used to create a composition.
     */
    urlAssetInitializationOptions: 
    /**
     * @paramLabel url
     */
    constructor(url: Foundation.URL);
    constructor();
    /**
     * Returns a track that contains the specified identifier.
     * @paramLabel withTrackID
     */
    track(withTrackID: Swift.Int32): AVFoundation.AVCompositionTrack;
    /**
     * Loads a track that contains the specified identifier.
     * @paramLabel withTrackID
     * @paramLabel completionHandler
     */
    loadTrack(withTrackID: Swift.Int32, completionHandler: (param0: [AVFoundation.AVCompositionTrack, Error])=> void): void;
    /**
     * Loads a track that contains the specified identifier.
     * @paramLabel withTrackID
     */
    loadTrack(withTrackID: Swift.Int32): AVFoundation.AVCompositionTrack;
    /**
     * Returns tracks that contain media of a specified characteristic.
     * @paramLabel withMediaType
     */
    tracks(withMediaType: AVFoundation.AVMediaType): AVFoundation.AVCompositionTrack[];
    /**
     * Loads tracks that contain media of a specified characteristic.
     * @paramLabel withMediaType
     * @paramLabel completionHandler
     */
    loadTracks(withMediaType: AVFoundation.AVMediaType, completionHandler: (param0: [AVFoundation.AVCompositionTrack[], Error])=> void): void;
    /**
     * Loads tracks that contain media of a specified characteristic.
     * @paramLabel withMediaType
     */
    loadTracks(withMediaType: AVFoundation.AVMediaType): AVFoundation.AVCompositionTrack[];
    /**
     * Returns tracks that contain media of a specified characteristic.
     * @paramLabel withMediaCharacteristic
     */
    tracks(withMediaCharacteristic: AVFoundation.AVMediaCharacteristic): AVFoundation.AVCompositionTrack[];
    /**
     * Loads tracks that contain media of a specified characteristic.
     * @paramLabel withMediaCharacteristic
     * @paramLabel completionHandler
     */
    loadTracks(withMediaCharacteristic: AVFoundation.AVMediaCharacteristic, completionHandler: (param0: [AVFoundation.AVCompositionTrack[], Error])=> void): void;
    /**
     * Loads tracks that contain media of a specified characteristic.
     * @paramLabel withMediaCharacteristic
     */
    loadTracks(withMediaCharacteristic: AVFoundation.AVMediaCharacteristic): AVFoundation.AVCompositionTrack[];
    /**
     * Returns an array of metadata items from the container with the specified format.
     * @paramLabel forFormat
     */
    metadata(forFormat: AVFoundation.AVMetadataFormat): AVFoundation.AVMetadataItem[];
    /**
     * Returns an array of chapters with a locale that best matches the list of preferred languages.
     * @paramLabel withTitleLocale
     * @paramLabel containingItemsWithCommonKeys
     */
    chapterMetadataGroups(withTitleLocale: Foundation.Locale, containingItemsWithCommonKeys: AVFoundation.AVMetadataKey[]): AVFoundation.AVTimedMetadataGroup[];
    /**
     * Returns an array of chapters with a locale that best matches the list of preferred languages.
     * @paramLabel bestMatchingPreferredLanguages
     */
    chapterMetadataGroups(bestMatchingPreferredLanguages: Swift.String[]): AVFoundation.AVTimedMetadataGroup[];
    /**
     * Returns a media selection group that contains one or more options with the specified media characteristic.
     * @paramLabel forMediaCharacteristic
     */
    mediaSelectionGroup(forMediaCharacteristic: AVFoundation.AVMediaCharacteristic): AVFoundation.AVMediaSelectionGroup;
    /**
     * Returns an identifier that no other tracks in the asset use.
     */
    unusedTrackID(): Swift.Int32;
    /**
     * A time value that indicates the asset’s duration.
     */
    duration: CoreMedia.CMTime
    /**
     * The asset’s rate preference for playing its media.
     */
    preferredRate: Swift.Float
    /**
     * The asset’s volume preference for playing its audible media.
     */
    preferredVolume: Swift.Float
    /**
     * The asset’s transform preference to apply to its visual content during presentation or processing.
     */
    preferredTransform: CoreFoundation.CGAffineTransform
    /**
     * A time value that indicates how closely playback follows the latest live stream content.
     */
    minimumTimeOffsetFromLive: CoreMedia.CMTime
    /**
     * A Boolean value that indicates whether the asset provides precise duration and timing.
     */
    providesPreciseDurationAndTiming: Swift.Bool
    /**
     * The track groups an asset contains.
     */
    trackGroups: AVFoundation.AVAssetTrackGroup[]
    /**
     * A metadata item that indicates the asset’s creation date.
     */
    creationDate: AVFoundation.AVMetadataItem
    /**
     * The lyrics of the asset in a language suitable for the current locale.
     */
    lyrics: Swift.String
    /**
     * The metadata items an asset contains for common metadata identifiers that provide a value.
     */
    commonMetadata: AVFoundation.AVMetadataItem[]
    /**
     * An array of metadata items for all metadata identifiers for which a value is available.
     */
    metadata: AVFoundation.AVMetadataItem[]
    /**
     * The metadata formats this asset contains.
     */
    availableMetadataFormats: AVFoundation.AVMetadataFormat[]
    /**
     * The locales of the asset’s chapter metadata.
     */
    availableChapterLocales: Foundation.Locale[]
    /**
     * An array of media characteristics for which a media selection option is available.
     */
    availableMediaCharacteristicsWithMediaSelectionOptions: AVFoundation.AVMediaCharacteristic[]
    /**
     * The default media selections for this asset’s media selection groups.
     */
    preferredMediaSelection: AVFoundation.AVMediaSelection
    /**
     * The array of available media selections for this asset.
     */
    allMediaSelections: AVFoundation.AVMediaSelection[]
    /**
     * A Boolean value that indicates whether the asset contains protected content.
     */
    hasProtectedContent: Swift.Bool
    /**
     * A Boolean value that indicates whether you can extend the asset by fragments.
     */
    canContainFragments: Swift.Bool
    /**
     * A Boolean value that indicates whether at least one movie fragment extends the asset.
     */
    containsFragments: Swift.Bool
    /**
     * The total duration of fragments that currently exist, or may exist in the future.
     */
    overallDurationHint: CoreMedia.CMTime
    /**
     * A Boolean value that indicates whether the asset has playable content.
     */
    isPlayable: Swift.Bool
    /**
     * A Boolean value that indicates whether you can export this asset using an export session.
     */
    isExportable: Swift.Bool
    /**
     * A Boolean value that indicates whether you can extract the asset’s media data using an asset reader.
     */
    isReadable: Swift.Bool
    /**
     * A Boolean value that indicates whether you can use the asset as a segment of a composition track.
     */
    isComposable: Swift.Bool
    /**
     * A Boolean value that indicates whether you can write the composition to the Saved Photos album.
     */
    isCompatibleWithSavedPhotosAlbum: Swift.Bool
    /**
     * A Boolean value that indicates whether the asset is compatible with AirPlay Video.
     */
    isCompatibleWithAirPlayVideo: Swift.Bool
}