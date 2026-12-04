import * as ObjectiveC from 'ObjectiveC';
import * as AVFoundation from 'AVFoundation';

/**
 * An object that provides information about segment data.
 */
export class AVAssetSegmentReport extends ObjectiveC.NSObject{
    /**
     * The type of segment data.
     */
    segmentType: AVFoundation.AVAssetSegmentType
    /**
     * The reports for the segment’s track data.
     */
    trackReports: AVFoundation.AVAssetSegmentTrackReport[]
}