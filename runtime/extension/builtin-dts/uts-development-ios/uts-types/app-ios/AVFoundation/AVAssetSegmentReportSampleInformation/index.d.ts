import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as CoreMedia from 'CoreMedia';

/**
 * An object that provides information about sample data in a track.
 */
export class AVAssetSegmentReportSampleInformation extends ObjectiveC.NSObject{
    /**
     * The presentation timestamp (PTS) of a sample.
     */
    presentationTimeStamp: CoreMedia.CMTime
    /**
     * The offset of a sample in the segment.
     */
    offset: Swift.Int
    /**
     * The length of the sample data.
     */
    length: Swift.Int
    /**
     * A Boolean value that indicates whether the sample is a key frame.
     */
    isSyncSample: Swift.Bool
}