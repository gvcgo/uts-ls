import * as Swift from 'Swift';
import * as AudioToolbox from 'AudioToolbox';

/**
 * A structure specifying the number of leading and trailing empty frames to be inserted. 
 */
export class AudioCodecPrimeInfo{
    constructor();
    /**
     * @paramLabel leadingFrames
     * @paramLabel trailingFrames
     */
    constructor(leadingFrames: Swift.UInt32, trailingFrames: Swift.UInt32);
}