import * as ObjectiveC from 'ObjectiveC';
import * as CoreMedia from 'CoreMedia';
import * as AVFoundation from 'AVFoundation';
import * as Swift from 'Swift';

/**
 * An object that provides information on a track in segment data.
 */
export class AVAssetSegmentTrackReport extends ObjectiveC.NSObject{
    /**
     * A persistent unique identifier for a track.
     */
    trackID: Swift.Int32
    /**
     * The type of media a track contains.
     */
    mediaType: AVFoundation.AVMediaType
    /**
     * The earliest presentation timestamp (PTS) for this track.
     */
    earliestPresentationTimeStamp: CoreMedia.CMTime
    /**
     * The duration of a track.
     */
    duration: CoreMedia.CMTime
    /**
     * Information about the first video sample in a track.
     */
    firstVideoSampleInformation: AVFoundation.AVAssetSegmentReportSampleInformation
}