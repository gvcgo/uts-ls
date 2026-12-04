import * as ObjectiveC from 'ObjectiveC';
import * as AVFoundation from 'AVFoundation';
import * as CoreMedia from 'CoreMedia';

/**
 * A mutable collection of metadata items that are valid for use during a specific time range.
 */
export class AVMutableTimedMetadataGroup extends AVFoundation.AVTimedMetadataGroup{
    /**
     * The time range of the timed metadata.
     */
    timeRange: CoreMedia.CMTimeRange
    /**
     * An array of metadata items in the timed metadata group.
     */
    items: AVFoundation.AVMetadataItem[]
    /**
     * @paramLabel items
     * @paramLabel timeRange
     */
    constructor(items: AVFoundation.AVMetadataItem[], timeRange: CoreMedia.CMTimeRange);
    /**
     * @paramLabel sampleBuffer
     */
    constructor(sampleBuffer: CoreMedia.CMSampleBuffer);
    constructor();
}