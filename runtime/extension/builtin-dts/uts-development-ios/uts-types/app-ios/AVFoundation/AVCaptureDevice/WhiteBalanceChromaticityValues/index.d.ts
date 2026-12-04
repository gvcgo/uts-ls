import * as Swift from 'Swift';
import * as AVFoundation from 'AVFoundation';

export namespace AVCaptureDevice{
    /**
     * A structure that defines CIE 1931 xy chromaticity values.
     */
    export class WhiteBalanceChromaticityValues{
        /**
         * Creates a structure for white balance chromaticity values from its x and y coordinates.
         */
        constructor();
        /**
         * Creates a structure for white balance chromaticity values from its x and y coordinates.
         * @paramLabel x
         * @paramLabel y
         */
        constructor(x: Swift.Float, y: Swift.Float);
    }
}