export * from "./AssociationType"

import * as ObjectiveC from 'ObjectiveC';
import * as CoreFoundation from 'CoreFoundation';
import * as CoreMedia from 'CoreMedia';
import * as Swift from 'Swift';
import * as AVFoundation from 'AVFoundation';

/**
 * An object that models a track of media that an asset contains.
 */
export class AVAssetTrack extends ObjectiveC.NSObject{
    /**
     * The asset object that contains this track.
     */
    asset: AVFoundation.AVAsset
    /**
     * The persistent unique identifier for this track.
     */
    trackID: Swift.Int32
    /**
     * The type of media that a track presents.
     */
    mediaType: AVFoundation.AVMediaType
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
     * Returns a Boolean value that indicates whether the track references media with the specified media characteristic.
     * @paramLabel _
     */
    hasMediaCharacteristic(param1: AVFoundation.AVMediaCharacteristic): Swift.Bool;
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
     * The time mappings from the track’s media samples to its timeline.
     */
    segments: AVFoundation.AVAssetTrackSegment[]
    /**
     * Retrieves a segment with a target time range that contains, or is closest to, the specified track time.
     * @paramLabel forTrackTime
     */
    segment(forTrackTime: CoreMedia.CMTime): AVFoundation.AVAssetTrackSegment;
    /**
     * Loads a segment with a target time range that contains, or is closest to, the specified track time.
     * @paramLabel forTrackTime
     * @paramLabel completionHandler
     */
    loadSegment(forTrackTime: CoreMedia.CMTime, completionHandler: (param0: [AVFoundation.AVAssetTrackSegment, Error])=> void): void;
    /**
     * Loads a segment with a target time range that contains, or is closest to, the specified track time.
     * @paramLabel forTrackTime
     */
    loadSegment(forTrackTime: CoreMedia.CMTime): AVFoundation.AVAssetTrackSegment;
    /**
     * Maps the specified track time through the appropriate time mapping and returns the resulting sample presentation time.
     * @paramLabel forTrackTime
     */
    samplePresentationTime(forTrackTime: CoreMedia.CMTime): CoreMedia.CMTime;
    /**
     * Loads a sample presentation time that maps to the specified track time.
     * @paramLabel forTrackTime
     * @paramLabel completionHandler
     */
    loadSamplePresentationTime(forTrackTime: CoreMedia.CMTime, completionHandler: (param0: [CoreMedia.CMTime, Error])=> void): void;
    /**
     * Loads a sample presentation time that maps to the specified track time.
     * @paramLabel forTrackTime
     */
    loadSamplePresentationTime(forTrackTime: CoreMedia.CMTime): CoreMedia.CMTime;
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
     * Returns metadata items that a track contains for the specified format.
     * @paramLabel forFormat
     */
    metadata(forFormat: AVFoundation.AVMetadataFormat): AVFoundation.AVMetadataItem[];
    /**
     * Loads metadata items that a track contains for the specified format.
     * @paramLabel for
     * @paramLabel completionHandler
     */
    loadMetadata(_for: AVFoundation.AVMetadataFormat, completionHandler: (param0: [AVFoundation.AVMetadataItem[], Error])=> void): void;
    /**
     * Loads metadata items that a track contains for the specified format.
     * @paramLabel for
     */
    loadMetadata(_for: AVFoundation.AVMetadataFormat): AVFoundation.AVMetadataItem[];
    /**
     * An array of association types that the track uses to associate with other tracks.
     */
    availableTrackAssociationTypes: AVFoundation.AVAssetTrack.AssociationType[]
    /**
     * Returns an array of associated tracks that have the specified association type.
     * @paramLabel ofType
     */
    associatedTracks(ofType: AVFoundation.AVAssetTrack.AssociationType): AVFoundation.AVAssetTrack[];
    /**
     * Loads associated tracks that have the specified association type.
     * @paramLabel ofType
     * @paramLabel completionHandler
     */
    loadAssociatedTracks(ofType: AVFoundation.AVAssetTrack.AssociationType, completionHandler: (param0: [AVFoundation.AVAssetTrack[], Error])=> void): void;
    /**
     * Loads associated tracks that have the specified association type.
     * @paramLabel ofType
     */
    loadAssociatedTracks(ofType: AVFoundation.AVAssetTrack.AssociationType): AVFoundation.AVAssetTrack[];
    /**
     * Creates a sample cursor and positions it at or near the specified presentation timestamp.
     * @paramLabel presentationTimeStamp
     */
    makeSampleCursor(presentationTimeStamp: CoreMedia.CMTime): AVFoundation.AVSampleCursor;
    /**
     * Creates a sample cursor and positions it at the track’s first media sample in decode order.
     */
    makeSampleCursorAtFirstSampleInDecodeOrder(): AVFoundation.AVSampleCursor;
    /**
     * Creates a sample cursor and positions it at the track’s last media sample in decode order.
     */
    makeSampleCursorAtLastSampleInDecodeOrder(): AVFoundation.AVSampleCursor;
}