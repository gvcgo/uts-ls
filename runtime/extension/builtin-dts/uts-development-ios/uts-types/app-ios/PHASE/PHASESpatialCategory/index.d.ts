import * as Swift from 'Swift';
import * as PHASE from 'PHASE';

/**
 * Sound resonance effects for spatial mixing.
 */
export class PHASESpatialCategory{
    /**
     * Initializes a spatial category with the given string.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    /**
     * A spatial category that refers to the unfiltered audio signal.
     */
    static directPathTransmission: PHASE.PHASESpatialCategory
    /**
     * A spatial category that refers to the earlier echoes along the duration of sound resonance.
     */
    static earlyReflections: PHASE.PHASESpatialCategory
    /**
     * A spatial category that refers to the later echoes along the duration of sound resonance.
     */
    static lateReverb: PHASE.PHASESpatialCategory
}