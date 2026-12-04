import * as Swift from 'Swift';
import * as AVFoundation from 'AVFoundation';

export namespace AVCaptureDevice{
    /**
     * A structure that defines RGB white balance gain values.
     */
    export class WhiteBalanceGains{
        /**
         * Initializes a white balance gain from its red, green, and blue gain components.
         */
        constructor();
        /**
         * Initializes a white balance gain from its red, green, and blue gain components.
         * @paramLabel redGain
         * @paramLabel greenGain
         * @paramLabel blueGain
         */
        constructor(redGain: Swift.Float, greenGain: Swift.Float, blueGain: Swift.Float);
    }
}