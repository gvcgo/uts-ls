import * as Swift from 'Swift';
import * as AVFoundation from 'AVFoundation';

export namespace AVCaptureDevice{
    /**
     * A structure that defines temperature and tint values correlated to a white-balance color.
     */
    export class WhiteBalanceTemperatureAndTintValues{
        /**
         * Creates a structure with a white balance temperature and tint.
         */
        constructor();
        /**
         * Creates a structure with a white balance temperature and tint.
         * @paramLabel temperature
         * @paramLabel tint
         */
        constructor(temperature: Swift.Float, tint: Swift.Float);
    }
}