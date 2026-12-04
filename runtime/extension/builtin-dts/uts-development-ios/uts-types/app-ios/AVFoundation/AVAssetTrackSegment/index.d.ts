import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as CoreMedia from 'CoreMedia';

/**
 * An object that represents a time range segment of an asset track.
 */
export class AVAssetTrackSegment extends ObjectiveC.NSObject{
    /**
     * The time range of the track that this segment presents.
     */
    timeMapping: CoreMedia.CMTimeMapping
    /**
     * A Boolean value that indicates whether the segment is empty.
     */
    isEmpty: Swift.Bool
}