import * as Swift from 'Swift';
import * as AudioToolbox from 'AudioToolbox';

/**
 * An audio unit’s audio level at a particular frequency.
 */
export class AudioUnitFrequencyResponseBin{
    constructor();
    /**
     * @paramLabel mFrequency
     * @paramLabel mMagnitude
     */
    constructor(mFrequency: Swift.Double, mMagnitude: Swift.Double);
}