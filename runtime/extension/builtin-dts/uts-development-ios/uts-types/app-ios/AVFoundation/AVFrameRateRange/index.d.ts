import * as ObjectiveC from 'ObjectiveC';
import * as CoreMedia from 'CoreMedia';
import * as Swift from 'Swift';

/**
 * An immutable type that represents a range of valid frame rates.
 */
export class AVFrameRateRange extends ObjectiveC.NSObject{
    /**
     * The minimum frame rate supported by the range.
     */
    minFrameRate: Swift.Double
    /**
     * The maximum frame rate supported by the range.
     */
    maxFrameRate: Swift.Double
    /**
     * The maximum frame duration supported by the range.
     */
    maxFrameDuration: CoreMedia.CMTime
    /**
     * The minimum frame duration supported by the range.
     */
    minFrameDuration: CoreMedia.CMTime
}