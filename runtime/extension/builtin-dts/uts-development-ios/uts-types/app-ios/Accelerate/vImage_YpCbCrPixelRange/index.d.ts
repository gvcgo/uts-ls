import * as Swift from 'Swift';
import * as Accelerate from 'Accelerate';

/**
 *  Range and clamping information for Y'CbCr pixel formats.
 */
export class vImage_YpCbCrPixelRange{
    /**
     * Returns a structure describing range and clamping information for Y'CbCr pixel formats.
     */
    constructor();
    /**
     * Returns a structure describing range and clamping information for Y'CbCr pixel formats.
     * @paramLabel Yp_bias
     * @paramLabel CbCr_bias
     * @paramLabel YpRangeMax
     * @paramLabel CbCrRangeMax
     * @paramLabel YpMax
     * @paramLabel YpMin
     * @paramLabel CbCrMax
     * @paramLabel CbCrMin
     */
    constructor(Yp_bias: Swift.Int32, CbCr_bias: Swift.Int32, YpRangeMax: Swift.Int32, CbCrRangeMax: Swift.Int32, YpMax: Swift.Int32, YpMin: Swift.Int32, CbCrMax: Swift.Int32, CbCrMin: Swift.Int32);
}