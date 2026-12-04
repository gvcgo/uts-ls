import * as Swift from 'Swift';
import * as AudioToolbox from 'AudioToolbox';

/**
 * A key-value pair that declares an attribute or behavior for an audio unit.
 */
export class AudioUnitProperty{
    /**
     * @paramLabel mAudioUnit
     * @paramLabel mPropertyID
     * @paramLabel mScope
     * @paramLabel mElement
     */
    constructor(mAudioUnit: Swift.OpaquePointer, mPropertyID: Swift.UInt32, mScope: Swift.UInt32, mElement: Swift.UInt32);
}