import * as Swift from 'Swift';
import * as SensorKit from 'SensorKit';

export namespace SRAmbientLightSample{
    /**
     * A coordinate pair that describes light brightness and tint.
     */
    export class Chromaticity{
        /**
         * Creates a chromaticity from the argument coordinate pair.
         */
        constructor();
        /**
         * Creates a chromaticity from the argument coordinate pair.
         * @paramLabel x
         * @paramLabel y
         */
        constructor(x: Swift.Float, y: Swift.Float);
    }
}