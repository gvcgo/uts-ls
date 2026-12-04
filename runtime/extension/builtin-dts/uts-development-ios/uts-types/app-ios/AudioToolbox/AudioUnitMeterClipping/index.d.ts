import * as Darwin from 'Darwin';
import * as Swift from 'Swift';
import * as AudioToolbox from 'AudioToolbox';

/**
 * Audio clipping that has occurred in a mixer unit.
 */
export class AudioUnitMeterClipping{
    constructor();
    /**
     * @paramLabel peakValueSinceLastCall
     * @paramLabel sawInfinity
     * @paramLabel sawNotANumber
     */
    constructor(peakValueSinceLastCall: Swift.Float, sawInfinity: Darwin.DarwinBoolean, sawNotANumber: Darwin.DarwinBoolean);
}