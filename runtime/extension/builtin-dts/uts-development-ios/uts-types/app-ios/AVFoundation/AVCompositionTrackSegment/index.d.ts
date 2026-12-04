import * as ObjectiveC from 'ObjectiveC';
import * as CoreMedia from 'CoreMedia';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as AVFoundation from 'AVFoundation';

/**
 * A track segment that maps a time from the source media track to the composition track.
 */
export class AVCompositionTrackSegment extends AVFoundation.AVAssetTrackSegment{
    /**
     * Creates an object that presents a segment of a media file that the specified URL references.
     * @paramLabel url
     * @paramLabel trackID
     * @paramLabel sourceTimeRange
     * @paramLabel targetTimeRange
     */
    constructor(url: Foundation.URL, trackID: Swift.Int32, sourceTimeRange: CoreMedia.CMTimeRange, targetTimeRange: CoreMedia.CMTimeRange);
    /**
     * Creates an object that presents a segment of a media file that the specified URL references.
     * @paramLabel timeRange
     */
    constructor(timeRange: CoreMedia.CMTimeRange);
    /**
     * A Boolean value that indicates whether the segment is empty.
     */
    isEmpty: Swift.Bool
    /**
     * A URL of the container file whose media this track segment presents.
     */
    sourceURL: Foundation.URL
    /**
     * An identifier of a track in the container file whose media this track segment presents.
     */
    sourceTrackID: Swift.Int32
}