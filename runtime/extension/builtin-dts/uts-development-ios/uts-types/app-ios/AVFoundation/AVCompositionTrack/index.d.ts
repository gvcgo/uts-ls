import * as ObjectiveC from 'ObjectiveC';
import * as CoreFoundation from 'CoreFoundation';
import * as Swift from 'Swift';
import * as CoreMedia from 'CoreMedia';
import * as AVFoundation from 'AVFoundation';

/**
 * A track in a composition that presents media of a uniform type.
 */
export class AVCompositionTrack extends AVFoundation.AVAssetTrack{
    /**
     * The time mappings from the track’s media samples to its timeline.
     */
    segments: AVFoundation.AVCompositionTrackSegment[]
    /**
     * Returns a segment whose target time range contains, or is closest to, the specified track time.
     * @paramLabel forTrackTime
     */
    segment(forTrackTime: CoreMedia.CMTime): AVFoundation.AVCompositionTrackSegment;
    /**
     * The replacement format descriptions.
     */
    formatDescriptionReplacements: AVFoundation.AVCompositionTrackFormatDescriptionReplacement[]
    /**
     * Returns a Boolean value that indicates whether the track references media with the specified media characteristic.
     * @paramLabel _
     */
    hasMediaCharacteristic(param1: AVFoundation.AVMediaCharacteristic): Swift.Bool;
    /**
     * Maps the specified track time through the appropriate time mapping and returns the resulting sample presentation time.
     * @paramLabel forTrackTime
     */
    samplePresentationTime(forTrackTime: CoreMedia.CMTime): CoreMedia.CMTime;
    /**
     * Returns metadata items that a track contains for the specified format.
     * @paramLabel forFormat
     */
    metadata(forFormat: AVFoundation.AVMetadataFormat): AVFoundation.AVMetadataItem[];
    /**
     * Returns an array of associated tracks that have the specified association type.
     * @paramLabel ofType
     */
    associatedTracks(ofType: AVFoundation.AVAssetTrack.AssociationType): AVFoundation.AVAssetTrack[];
    /**
     * The format descriptions of the media samples that a track references.
     */
    formatDescriptions: any[]
    /**
     * A Boolean value that indicates whether the track is playable in the current environment.
     */
    isPlayable: Swift.Bool
    /**
     * A Boolean value that indicates whether the track is decodable in the current environment.
     */
    isDecodable: Swift.Bool
    /**
     * A Boolean value that indicates whether the track’s container enables it.
     */
    isEnabled: Swift.Bool
    /**
     * A Boolean value that indicates whether this track references sample data only within its container file.
     */
    isSelfContained: Swift.Bool
    /**
     * The total number of bytes of sample data the track requires.
     */
    totalSampleDataLength: Swift.Int64
    /**
     * The time range of the track within the overall timeline of the asset.
     */
    timeRange: CoreMedia.CMTimeRange
    /**
     * The natural time scale of the media that a track references.
     */
    naturalTimeScale: Swift.Int32
    /**
     * The estimated data rate, in bits per second, of the media that the track references.
     */
    estimatedDataRate: Swift.Float
    /**
     * The language code of the track.
     */
    languageCode: Swift.String
    /**
     * The language tag of the track.
     */
    extendedLanguageTag: Swift.String
    /**
     * The natural dimensions of the media data that the track references.
     */
    naturalSize: CoreFoundation.CGSize
    /**
     * The track’s transform preference to apply to its visual content during presentation or processing.
     */
    preferredTransform: CoreFoundation.CGAffineTransform
    /**
     * The track’s volume preference for playing its audible media.
     */
    preferredVolume: Swift.Float
    /**
     * A Boolean value that indicates whether the track has sample dependencies.
     */
    hasAudioSampleDependencies: Swift.Bool
    /**
     * The frame rate of the track, in frames per second.
     */
    nominalFrameRate: Swift.Float
    /**
     * The minimum duration of the track’s frames.
     */
    minFrameDuration: CoreMedia.CMTime
    /**
     * A Boolean value that indicates whether samples in the track may have different presentation and decode timestamps.
     */
    requiresFrameReordering: Swift.Bool
    /**
     * An array of metadata items for all common metadata keys that have a value.
     */
    commonMetadata: AVFoundation.AVMetadataItem[]
    /**
     * An array of metadata items for all metadata identifiers that have a value.
     */
    metadata: AVFoundation.AVMetadataItem[]
    /**
     * An array of metadata formats available for the track.
     */
    availableMetadataFormats: AVFoundation.AVMetadataFormat[]
    /**
     * An array of association types that the track uses to associate with other tracks.
     */
    availableTrackAssociationTypes: AVFoundation.AVAssetTrack.AssociationType[]
    /**
     * A Boolean value that indicates whether the track can provide instances of sample cursors to traverse its media samples and discover information.
     */
    canProvideSampleCursors: Swift.Bool
}