import * as Swift from 'Swift';
import * as AVFAudio from 'AVFAudio';

/**
 * Priming information for audio conversion.
 */
export class AVAudioConverterPrimeInfo{
    /**
     * Creates a priming information instance with the specified leading and trailing frames.
     */
    constructor();
    /**
     * Creates a priming information instance with the specified leading and trailing frames.
     * @paramLabel leadingFrames
     * @paramLabel trailingFrames
     */
    constructor(leadingFrames: Swift.UInt32, trailingFrames: Swift.UInt32);
}