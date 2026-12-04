import * as ObjectiveC from 'ObjectiveC';
import * as CoreMedia from 'CoreMedia';
import * as CoreFoundation from 'CoreFoundation';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as AVFoundation from 'AVFoundation';

/**
 * A mutable object that represents an audiovisual container that conforms to the QuickTime movie file format or a related format like MPEG-4.
 */
export class AVMutableMovie extends AVFoundation.AVMovie{
    /**
     * Creates a mutable movie object without tracks.
     * @paramLabel url
     * @paramLabel options
     * @paramLabel error
     */
    constructor(url: Foundation.URL, options: , error: void);
    /**
     * Creates a mutable movie object without tracks.
     * @paramLabel data
     * @paramLabel options
     * @paramLabel error
     */
    constructor(data: Foundation.Data, options: , error: void);
    /**
     * Creates a mutable movie object without tracks.
     * @paramLabel settingsFrom
     * @paramLabel options
     */
    constructor(settingsFrom: AVFoundation.AVMovie, options: );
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
     * The time scale of the movie.
     */
    timescale: Swift.Int32
    /**
     * The tracks that a movie contains.
     */
    tracks: AVFoundation.AVMutableMovieTrack[]
    /**
     * Creates a mutable movie object without tracks.
     * @paramLabel url
     * @paramLabel options
     */
    constructor(url: Foundation.URL, options: );
    /**
     * Creates a mutable movie object without tracks.
     * @paramLabel data
     * @paramLabel options
     */
    constructor(data: Foundation.Data, options: );
    /**
     * Creates a mutable movie object without tracks.
     * @paramLabel url
     */
    constructor(url: Foundation.URL);
    /**
     * Creates a mutable movie object without tracks.
     */
    constructor();
    /**
     * A Boolean value that indicates whether the movie is in a modified state.
     */
    isModified: Swift.Bool
    /**
     * The default storage container for media data that you add to a movie.
     */
    defaultMediaDataStorage: AVFoundation.AVMediaDataStorage
    /**
     * A time period indicating the duration for interleaving runs of samples for each track.
     */
    interleavingPeriod: CoreMedia.CMTime
    /**
     * Inserts all of the tracks in a specified time range of an asset into a movie.
     * @paramLabel _
     * @paramLabel of
     * @paramLabel at
     * @paramLabel copySampleData
     */
    insertTimeRange(param1: CoreMedia.CMTimeRange, of: AVFoundation.AVAsset, at: CoreMedia.CMTime, copySampleData: Swift.Bool): void;
    /**
     * Adds an empty time range to a movie.
     * @paramLabel _
     */
    insertEmptyTimeRange(param1: CoreMedia.CMTimeRange): void;
    /**
     * Removes the specified time range from a movie.
     * @paramLabel _
     */
    removeTimeRange(param1: CoreMedia.CMTimeRange): void;
    /**
     * Changes the duration of a time range in a movie.
     * @paramLabel _
     * @paramLabel toDuration
     */
    scale(param1: CoreMedia.CMTimeRange, toDuration: CoreMedia.CMTime): void;
    /**
     * Provides a reference to a track from a mutable movie into which you can insert any time range.
     * @paramLabel compatibleWith
     */
    mutableTrack(compatibleWith: AVFoundation.AVAssetTrack): AVFoundation.AVMutableMovieTrack;
    /**
     * Adds an empty track to the target movie.
     * @paramLabel withMediaType
     * @paramLabel copySettingsFrom
     * @paramLabel options
     */
    addMutableTrack(withMediaType: AVFoundation.AVMediaType, copySettingsFrom: AVFoundation.AVAssetTrack, options: ): AVFoundation.AVMutableMovieTrack;
    /**
     * Adds one or more empty tracks to the target movie and copies the track settings from the source tracks.
     * @paramLabel from
     * @paramLabel options
     */
    addMutableTracksCopyingSettings(from: AVFoundation.AVAssetTrack[], options: ): AVFoundation.AVMutableMovieTrack[];
    /**
     * Removes the specified track from the target movie.
     * @paramLabel _
     */
    removeTrack(param1: AVFoundation.AVMovieTrack): void;
    /**
     * An array of metadata items for all metadata identifiers for which a value is available.
     */
    metadata: AVFoundation.AVMetadataItem[]
    /**
     * Retrieves a track in the movie that contains the specified identifier.
     * @paramLabel withTrackID
     */
    track(withTrackID: Swift.Int32): AVFoundation.AVMutableMovieTrack;
    /**
     * Loads a track that contains the specified identifier.
     * @paramLabel withTrackID
     * @paramLabel completionHandler
     */
    loadTrack(withTrackID: Swift.Int32, completionHandler: (param0: [AVFoundation.AVMutableMovieTrack, Error])=> void): void;
    /**
     * Loads a track that contains the specified identifier.
     * @paramLabel withTrackID
     */
    loadTrack(withTrackID: Swift.Int32): AVFoundation.AVMutableMovieTrack;
    /**
     * Retrieve tracks in the movie that present media of the specified characteristic.
     * @paramLabel withMediaType
     */
    tracks(withMediaType: AVFoundation.AVMediaType): AVFoundation.AVMutableMovieTrack[];
    /**
     * Loads tracks that contain media of a specified characteristic.
     * @paramLabel withMediaType
     * @paramLabel completionHandler
     */
    loadTracks(withMediaType: AVFoundation.AVMediaType, completionHandler: (param0: [AVFoundation.AVMutableMovieTrack[], Error])=> void): void;
    /**
     * Loads tracks that contain media of a specified characteristic.
     * @paramLabel withMediaType
     */
    loadTracks(withMediaType: AVFoundation.AVMediaType): AVFoundation.AVMutableMovieTrack[];
    /**
     * Retrieve tracks in the movie that present media of the specified characteristic.
     * @paramLabel withMediaCharacteristic
     */
    tracks(withMediaCharacteristic: AVFoundation.AVMediaCharacteristic): AVFoundation.AVMutableMovieTrack[];
    /**
     * Loads tracks that contain media of a specified characteristic.
     * @paramLabel withMediaCharacteristic
     * @paramLabel completionHandler
     */
    loadTracks(withMediaCharacteristic: AVFoundation.AVMediaCharacteristic, completionHandler: (param0: [AVFoundation.AVMutableMovieTrack[], Error])=> void): void;
    /**
     * Loads tracks that contain media of a specified characteristic.
     * @paramLabel withMediaCharacteristic
     */
    loadTracks(withMediaCharacteristic: AVFoundation.AVMediaCharacteristic): AVFoundation.AVMutableMovieTrack[];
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