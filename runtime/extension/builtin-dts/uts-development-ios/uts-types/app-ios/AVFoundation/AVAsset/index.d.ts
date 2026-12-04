import * as ObjectiveC from 'ObjectiveC';
import * as CoreFoundation from 'CoreFoundation';
import * as Swift from 'Swift';
import * as CoreMedia from 'CoreMedia';
import * as Foundation from 'Foundation';
import * as AVFoundation from 'AVFoundation';

/**
 * An object that models timed audiovisual media.
 */
export class AVAsset extends ObjectiveC.NSObject{
    /**
     * Creates an asset that models the media at the specified URL.
     * @paramLabel url
     */
    constructor(url: Foundation.URL);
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
     * Creates an asset that models the media at the specified URL.
     */
    constructor();
    /**
     * A Boolean value that indicates whether the asset provides precise duration and timing.
     */
    providesPreciseDurationAndTiming: Swift.Bool
    /**
     * Cancels all pending requests to asynchronously load property values.
     */
    cancelLoading(): void;
    /**
     * The restrictions that an asset places on how it resolves references to external media.
     */
    referenceRestrictions: AVFoundation.AVAssetReferenceRestrictions
    /**
     * The tracks an asset contains.
     */
    tracks: AVFoundation.AVAssetTrack[]
    /**
     * Returns a track that contains the specified identifier.
     * @paramLabel withTrackID
     */
    track(withTrackID: Swift.Int32): AVFoundation.AVAssetTrack;
    /**
     * Loads a track that contains the specified identifier.
     * @paramLabel withTrackID
     * @paramLabel completionHandler
     */
    loadTrack(withTrackID: Swift.Int32, completionHandler: (param0: [AVFoundation.AVAssetTrack, Error])=> void): void;
    /**
     * Loads a track that contains the specified identifier.
     * @paramLabel withTrackID
     */
    loadTrack(withTrackID: Swift.Int32): AVFoundation.AVAssetTrack;
    /**
     * Returns an array of asset tracks matching the specified media characteristic.
     * @paramLabel withMediaType
     */
    tracks(withMediaType: AVFoundation.AVMediaType): AVFoundation.AVAssetTrack[];
    /**
     * Loads tracks that contain media of a specified type.
     * @paramLabel withMediaType
     * @paramLabel completionHandler
     */
    loadTracks(withMediaType: AVFoundation.AVMediaType, completionHandler: (param0: [AVFoundation.AVAssetTrack[], Error])=> void): void;
    /**
     * Loads tracks that contain media of a specified type.
     * @paramLabel withMediaType
     */
    loadTracks(withMediaType: AVFoundation.AVMediaType): AVFoundation.AVAssetTrack[];
    /**
     * Returns an array of asset tracks matching the specified media characteristic.
     * @paramLabel withMediaCharacteristic
     */
    tracks(withMediaCharacteristic: AVFoundation.AVMediaCharacteristic): AVFoundation.AVAssetTrack[];
    /**
     * Loads tracks that contain media of a specified type.
     * @paramLabel withMediaCharacteristic
     * @paramLabel completionHandler
     */
    loadTracks(withMediaCharacteristic: AVFoundation.AVMediaCharacteristic, completionHandler: (param0: [AVFoundation.AVAssetTrack[], Error])=> void): void;
    /**
     * Loads tracks that contain media of a specified type.
     * @paramLabel withMediaCharacteristic
     */
    loadTracks(withMediaCharacteristic: AVFoundation.AVMediaCharacteristic): AVFoundation.AVAssetTrack[];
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
     * Returns an array of metadata items from the container with the specified format.
     * @paramLabel forFormat
     */
    metadata(forFormat: AVFoundation.AVMetadataFormat): AVFoundation.AVMetadataItem[];
    /**
     * Loads an array of metadata items that the asset contains for the specified format.
     * @paramLabel for
     * @paramLabel completionHandler
     */
    loadMetadata(_for: AVFoundation.AVMetadataFormat, completionHandler: (param0: [AVFoundation.AVMetadataItem[], Error])=> void): void;
    /**
     * Loads an array of metadata items that the asset contains for the specified format.
     * @paramLabel for
     */
    loadMetadata(_for: AVFoundation.AVMetadataFormat): AVFoundation.AVMetadataItem[];
    /**
     * The locales of the asset’s chapter metadata.
     */
    availableChapterLocales: Foundation.Locale[]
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
     * Loads chapter metadata with a locale that best matches the list of preferred languages.
     * @paramLabel bestMatchingPreferredLanguages
     * @paramLabel completionHandler
     */
    loadChapterMetadataGroups(bestMatchingPreferredLanguages: Swift.String[], completionHandler: (param0: [AVFoundation.AVTimedMetadataGroup[], Error])=> void): void;
    /**
     * Loads chapter metadata with a locale that best matches the list of preferred languages.
     * @paramLabel bestMatchingPreferredLanguages
     */
    loadChapterMetadataGroups(bestMatchingPreferredLanguages: Swift.String[]): AVFoundation.AVTimedMetadataGroup[];
    /**
     * An array of media characteristics for which a media selection option is available.
     */
    availableMediaCharacteristicsWithMediaSelectionOptions: AVFoundation.AVMediaCharacteristic[]
    /**
     * Returns a media selection group that contains one or more options with the specified media characteristic.
     * @paramLabel forMediaCharacteristic
     */
    mediaSelectionGroup(forMediaCharacteristic: AVFoundation.AVMediaCharacteristic): AVFoundation.AVMediaSelectionGroup;
    /**
     * Loads a media selection group that contains one or more options with the specified media characteristic.
     * @paramLabel for
     * @paramLabel completionHandler
     */
    loadMediaSelectionGroup(_for: AVFoundation.AVMediaCharacteristic, completionHandler: (param0: [AVFoundation.AVMediaSelectionGroup, Error])=> void): void;
    /**
     * Loads a media selection group that contains one or more options with the specified media characteristic.
     * @paramLabel for
     */
    loadMediaSelectionGroup(_for: AVFoundation.AVMediaCharacteristic): AVFoundation.AVMediaSelectionGroup;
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
     * A Boolean value that indicates whether you can write the asset to the Saved Photos album.
     */
    isCompatibleWithSavedPhotosAlbum: Swift.Bool
    /**
     * A Boolean value that indicates whether the asset is compatible with AirPlay Video.
     */
    isCompatibleWithAirPlayVideo: Swift.Bool
    /**
     * Returns an identifier that no other tracks in the asset use.
     */
    unusedTrackID(): Swift.Int32;
    /**
     * Loads an identifier that no other track in the asset uses.
     * @paramLabel completionHandler
     */
    findUnusedTrackID(completionHandler: (param0: [Swift.Int32, Error])=> void): void;
    /**
     * Loads an identifier that no other track in the asset uses.
     */
    findUnusedTrackID(): Swift.Int32;
    /**
     * Loads chapter metadata with a locale that best matches the list of preferred languages.
     * @paramLabel withTitleLocale
     * @paramLabel containingItemsWithCommonKeys
     */
    loadChapterMetadataGroups(withTitleLocale: Foundation.Locale, containingItemsWithCommonKeys: AVFoundation.AVMetadataKey[]): AVFoundation.AVTimedMetadataGroup[];
}