import * as Swift from 'Swift';
import * as VideoToolbox from 'VideoToolbox';

/**
 * Flags that indicate encoder state.
 */
export class VTEncodeInfoFlags{
    /**
     * Creates a flags structure with a raw value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt32);
    rawValue: Swift.UInt32
    /**
     * A flag that indicates that an encode operation ran asynchronously.
     */
    static asynchronous: VideoToolbox.VTEncodeInfoFlags
    /**
     * A flag that indicates that a frame dropped during encoding.
     */
    static frameDropped: VideoToolbox.VTEncodeInfoFlags
}