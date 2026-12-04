import * as ObjectiveC from 'ObjectiveC';
import * as CoreMedia from 'CoreMedia';
import * as AVFoundation from 'AVFoundation';

/**
 * A collection of metadata items that are valid for use during a specific time range.
 */
export class AVTimedMetadataGroup extends AVFoundation.AVMetadataGroup{
    /**
     * Creates a timed metadata group with a sample buffer.
     * @paramLabel items
     * @paramLabel timeRange
     */
    constructor(items: AVFoundation.AVMetadataItem[], timeRange: CoreMedia.CMTimeRange);
    /**
     * Creates a timed metadata group with a sample buffer.
     * @paramLabel sampleBuffer
     */
    constructor(sampleBuffer: CoreMedia.CMSampleBuffer);
    /**
     * The time range for the timed metadata.
     */
    timeRange: CoreMedia.CMTimeRange
    /**
     * An array of metadata items in the timed metadata group.
     */
    items: AVFoundation.AVMetadataItem[]
    /**
     * Creates a timed metadata group with a sample buffer.
     */
    constructor();
    /**
     * Creates a format description based on the receiver's items.
     */
    copyFormatDescription(): CoreMedia.CMFormatDescription;
}