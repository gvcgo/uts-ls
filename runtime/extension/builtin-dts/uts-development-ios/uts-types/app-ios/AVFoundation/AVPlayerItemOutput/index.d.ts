import * as ObjectiveC from 'ObjectiveC';
import * as AVFoundation from 'AVFoundation';
import * as Swift from 'Swift';
import * as CoreMedia from 'CoreMedia';

/**
 * An abstract class that defines the common interface to output media data from a player item.
 */
export class AVPlayerItemOutput extends ObjectiveC.NSObject{
    /**
     * Converts a Core Video timestamp to the item’s timebase. 
     * @paramLabel forHostTime
     */
    itemTime(forHostTime: Swift.Double): CoreMedia.CMTime;
    /**
     * Converts a Core Video timestamp to the item’s timebase. 
     * @paramLabel forMachAbsoluteTime
     */
    itemTime(forMachAbsoluteTime: Swift.Int64): CoreMedia.CMTime;
    /**
     * A Boolean value that indicates whether the player object renders the receiver’s output.
     */
    suppressesPlayerRendering: Swift.Bool
    constructor();
}