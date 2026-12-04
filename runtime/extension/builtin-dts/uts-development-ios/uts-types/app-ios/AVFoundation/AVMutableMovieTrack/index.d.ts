import * as ObjectiveC from 'ObjectiveC';
import * as CoreMedia from 'CoreMedia';
import * as CoreFoundation from 'CoreFoundation';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as AVFoundation from 'AVFoundation';

/**
 * A mutable track that conforms to the QuickTime or ISO base media file format.
 */
export class AVMutableMovieTrack extends AVFoundation.AVMovieTrack{
    /**
     * A storage container for the media data to be added to a track.
     */
    mediaDataStorage: AVFoundation.AVMediaDataStorage
    /**
     * The base URL for sample references.
     */
    sampleReferenceBaseURL: Foundation.URL
    /**
     * A Boolean value that indicates whether the track’s container enables it.
     */
    isEnabled: Swift.Bool
    /**
     * A number that identifies the track as a member of a particular alternate group.
     */
    alternateGroupID: Swift.Int
    /**
     * A Boolean value that indicates whether a track is in a modified state.
     */
    isModified: Swift.Bool
    /**
     * A Boolean value that indicates whether a track contains protected content.
     */
    hasProtectedContent: Swift.Bool
    /**
     * The time scale for tracks that contain the 
 atom.
     */
    timescale: Swift.Int32
    /**
     * The language code of the track.
     */
    languageCode: Swift.String
    /**
     * The language tag of the track.
     */
    extendedLanguageTag: Swift.String
    /**
     * The dimensions used to display the visual media data for the track.
     */
    naturalSize: CoreFoundation.CGSize
    /**
     * The transform performed on the visual media data of the track for display purposes.
     */
    preferredTransform: CoreFoundation.CGAffineTransform
    /**
     * The layer level for the visual media of the track.
     */
    layer: Swift.Int
    /**
     * The clean aperture dimension of the track.
     */
    cleanApertureDimensions: CoreFoundation.CGSize
    /**
     * The production aperture dimensions of the track.
     */
    productionApertureDimensions: CoreFoundation.CGSize
    /**
     * The encoded pixels dimensions of the track.
     */
    encodedPixelsDimensions: CoreFoundation.CGSize
    /**
     * The preferred volume for the audible medata data of the track.
     */
    preferredVolume: Swift.Float
    /**
     * The maximum size to use for each chunk of sample data written to the file for file types that support media chunk duration.
     */
    preferredMediaChunkSize: Swift.Int
    /**
     * The maximum duration to use for each chunk of sample data written to the file for file types that support media chunk duration.
     */
    preferredMediaChunkDuration: CoreMedia.CMTime
    /**
     * The boundary for media chunk alignment for file types that support media chunk alignment.
     */
    preferredMediaChunkAlignment: Swift.Int
    /**
     * Inserts a portion of an asset track into the target movie.
     * @paramLabel _
     * @paramLabel of
     * @paramLabel at
     * @paramLabel copySampleData
     */
    insertTimeRange(param1: CoreMedia.CMTimeRange, of: AVFoundation.AVAssetTrack, at: CoreMedia.CMTime, copySampleData: Swift.Bool): void;
    /**
     * Adds an empty time range to a track.
     * @paramLabel _
     */
    insertEmptyTimeRange(param1: CoreMedia.CMTimeRange): void;
    /**
     * Removes the specified time range from a track.
     * @paramLabel _
     */
    removeTimeRange(param1: CoreMedia.CMTimeRange): void;
    /**
     * Changes the duration of a time range in a track.
     * @paramLabel _
     * @paramLabel toDuration
     */
    scaleTimeRange(param1: CoreMedia.CMTimeRange, toDuration: CoreMedia.CMTime): void;
    /**
     * An array of metadata stored by the track.
     */
    metadata: AVFoundation.AVMetadataItem[]
    /**
     * Creates a specific type of track association between two tracks.
     * @paramLabel to
     * @paramLabel type
     */
    addTrackAssociation(to: AVFoundation.AVMovieTrack, type: AVFoundation.AVAssetTrack.AssociationType): void;
    /**
     * Removes a specific type of track association between two tracks.
     * @paramLabel to
     * @paramLabel type
     */
    removeTrackAssociation(to: AVFoundation.AVMovieTrack, type: AVFoundation.AVAssetTrack.AssociationType): void;
    /**
     * Replaces the track’s format description with a new format description.
     * @paramLabel _
     * @paramLabel with
     */
    replaceFormatDescription(param1: CoreMedia.CMFormatDescription, _with: CoreMedia.CMFormatDescription): void;
    /**
     * Appends sample data to a media file and adds sample references for the added data to a track’s media sample tables.
     * @paramLabel _
     * @paramLabel decodeTime
     * @paramLabel presentationTime
     */
    append(param1: CoreMedia.CMSampleBuffer, decodeTime: Swift.UnsafeMutablePointer<CoreMedia.CMTime>, presentationTime: Swift.UnsafeMutablePointer<CoreMedia.CMTime>): void;
    /**
     * Inserts a reference to a media time range into a track.
     * @paramLabel _
     * @paramLabel into
     */
    insertMediaTimeRange(param1: CoreMedia.CMTimeRange, into: CoreMedia.CMTimeRange): Swift.Bool;
    /**
     * Returns a Boolean value that indicates whether the track references media with the specified media characteristic.
     * @paramLabel _
     */
    hasMediaCharacteristic(param1: AVFoundation.AVMediaCharacteristic): Swift.Bool;
    /**
     * Returns a segment whose target time range contains, or is closest to, the specified track time.
     * @paramLabel forTrackTime
     */
    segment(forTrackTime: CoreMedia.CMTime): AVFoundation.AVAssetTrackSegment;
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
     * An array of metadata items for all common metadata keys that have a value.
     */
    commonMetadata: AVFoundation.AVMetadataItem[]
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