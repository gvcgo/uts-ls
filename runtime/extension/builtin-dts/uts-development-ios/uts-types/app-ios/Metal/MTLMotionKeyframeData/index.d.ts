import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Metal from 'Metal';

/**
 * Geometry data for a specific keyframe to use in a moving object.
 */
export class MTLMotionKeyframeData extends ObjectiveC.NSObject{
    /**
     * The buffer that holds the geometry data.
     */
    buffer: Metal.MTLBuffer
    /**
     * The offset, in bytes, to the keyframe data.
     */
    offset: Swift.Int
    constructor();
}