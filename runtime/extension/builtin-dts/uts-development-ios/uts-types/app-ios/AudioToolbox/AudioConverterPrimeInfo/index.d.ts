import * as Swift from 'Swift';
import * as AudioToolbox from 'AudioToolbox';

/**
 * Specifies priming information for an audio converter, used as a value for the 
 property.
 */
export class AudioConverterPrimeInfo{
    constructor();
    /**
     * @paramLabel leadingFrames
     * @paramLabel trailingFrames
     */
    constructor(leadingFrames: Swift.UInt32, trailingFrames: Swift.UInt32);
}