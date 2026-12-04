import * as Swift from 'Swift';
import * as PHASE from 'PHASE';

export namespace PHASESpatialPipeline{
    /**
     * Sound resonance options for a spatial pipeline.
     */
    export class Flags{
        /**
         * Initializes a spatial flag with the given string.
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.UInt);
        rawValue: Swift.UInt
        /**
         * A spatial property that refers to the original audio signal.
         */
        static directPathTransmission: PHASE.PHASESpatialPipeline.Flags
        /**
         * A spatial property that refers to the earlier echoes along the duration of sound resonance.
         */
        static earlyReflections: PHASE.PHASESpatialPipeline.Flags
        /**
         * A spatial property that refers to the later echoes along the duration of sound resonance.
         */
        static lateReverb: PHASE.PHASESpatialPipeline.Flags
    }
}