import * as Swift from 'Swift';
import * as AudioToolbox from 'AudioToolbox';

/**
 * An adjustable audio unit attribute such as volume, pitch, or filter cutoff frequency.
 */
export class AudioUnitParameter{
    /**
     * @paramLabel mAudioUnit
     * @paramLabel mParameterID
     * @paramLabel mScope
     * @paramLabel mElement
     */
    constructor(mAudioUnit: Swift.OpaquePointer, mParameterID: Swift.UInt32, mScope: Swift.UInt32, mElement: Swift.UInt32);
}