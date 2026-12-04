import * as Swift from 'Swift';
import * as GameController from 'GameController';

export namespace GCDualSenseAdaptiveTrigger{
    /**
     * The resistive strengths for multiple positions on a trigger.
     */
    export class PositionalResistiveStrengths{
        /**
         * Creates an empty resistive strengths structure.
         */
        constructor();
        /**
         * Creates an empty resistive strengths structure.
         * @paramLabel values
         */
        constructor(values: [Swift.Float, Swift.Float, Swift.Float, Swift.Float, Swift.Float, Swift.Float, Swift.Float, Swift.Float, Swift.Float, Swift.Float]);
    }
}