import * as Swift from 'Swift';
import * as AudioToolbox from 'AudioToolbox';

export class AudioBytePacketTranslationFlags{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt32);
    rawValue: Swift.UInt32
    /**
     * If set, the result value is an estimate.
     */
    static bytePacketTranslationFlag_IsEstimate: AudioToolbox.AudioBytePacketTranslationFlags
}