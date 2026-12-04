import * as Swift from 'Swift';
import * as GameController from 'GameController';

export namespace GCDualSenseAdaptiveTrigger{
    /**
     * The amplitudes for multiple positions on a trigger.
     */
    export class PositionalAmplitudes{
        /**
         * Creates an empty positional amplitudes structure.
         */
        constructor();
        /**
         * Creates an empty positional amplitudes structure.
         * @paramLabel values
         */
        constructor(values: [Swift.Float, Swift.Float, Swift.Float, Swift.Float, Swift.Float, Swift.Float, Swift.Float, Swift.Float, Swift.Float, Swift.Float]);
    }
}