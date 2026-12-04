import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as AVFoundation from 'AVFoundation';
import * as CoreMedia from 'CoreMedia';
import * as CoreFoundation from 'CoreFoundation';
import * as Swift from 'Swift';

/**
 * A mutable track in a composition that you use to insert, remove, and scale track segments without affecting their low-level representation.
 */
export class AVMutableCompositionTrack extends AVFoundation.AVCompositionTrack{
    /**
     * A Boolean value that indicates whether the tracks is in an enabled state.
     */
    isEnabled: Swift.Bool
    /**
     * The time scale in which you can perform time-based operations without extra numerical conversion.
     */
    naturalTimeScale: Swift.Int32
    /**
     * The language associated with the track, as an ISO 639-2/T language code.
     */
    languageCode: Swift.String
    /**
     * The language tag associated with the track, as an RFC 4646 language tag.
     */
    extendedLanguageTag: Swift.String
    /**
     * The preferred transformation of the visual media data for display purposes.
     */
    preferredTransform: CoreFoundation.CGAffineTransform
    /**
     * The volume the track prefers for its audible media data.
     */
    preferredVolume: Swift.Float
    /**
     * The track segments that a composition track contains.
     */
    segments: 
    /**
     * Inserts a time range of media from a source track into a composition track.
     * @paramLabel _
     * @paramLabel of
     * @paramLabel at
     */
    insertTimeRange(param1: CoreMedia.CMTimeRange, of: AVFoundation.AVAssetTrack, at: CoreMedia.CMTime): void;
    /**
     * Inserts the time ranges of multiple source tracks into a track of a composition.
     * @paramLabel _
     * @paramLabel of
     * @paramLabel at
     */
    insertTimeRanges(param1: Foundation.NSValue[], of: AVFoundation.AVAssetTrack[], at: CoreMedia.CMTime): void;
    /**
     * Adds or extends an empty time range within the track.
     * @paramLabel _
     */
    insertEmptyTimeRange(param1: CoreMedia.CMTimeRange): void;
    /**
     * Removes a time range of media from a composition track.
     * @paramLabel _
     */
    removeTimeRange(param1: CoreMedia.CMTimeRange): void;
    /**
     * Changes the duration of a time range of the track.
     * @paramLabel _
     * @paramLabel toDuration
     */
    scaleTimeRange(param1: CoreMedia.CMTimeRange, toDuration: CoreMedia.CMTime): void;
    /**
     * Returns a Boolean value that indicates whether a given array of track segments conform to the timing rules for a composition track.
     * @paramLabel _
     */
    validateSegments(param1: AVFoundation.AVCompositionTrackSegment[]): void;
    /**
     * Establishes a track association of a specific type between two tracks.
     * @paramLabel to
     * @paramLabel type
     */
    addTrackAssociation(to: AVFoundation.AVCompositionTrack, type: AVFoundation.AVAssetTrack.AssociationType): void;
    /**
     * Removes an association from a composition track.
     * @paramLabel to
     * @paramLabel type
     */
    removeTrackAssociation(to: AVFoundation.AVCompositionTrack, type: AVFoundation.AVAssetTrack.AssociationType): void;
    /**
     * Replaces a format description with another or cancels a previous replacement.
     * @paramLabel _
     * @paramLabel with
     */
    replaceFormatDescription(param1: CoreMedia.CMFormatDescription, _with: CoreMedia.CMFormatDescription): void;
}