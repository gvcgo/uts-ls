import * as Swift from 'Swift';
import * as Accelerate from 'Accelerate';

/**
 * A 3 x 3 matrix for converting Y'CbCr signals to RGB.
 */
export class vImage_YpCbCrToARGBMatrix{
    /**
     * Creates a 3 x 3 zero matrix for converting Y'CbCr signals to RGB.
     */
    constructor();
    /**
     * Creates a 3 x 3 zero matrix for converting Y'CbCr signals to RGB.
     * @paramLabel Yp
     * @paramLabel Cr_R
     * @paramLabel Cr_G
     * @paramLabel Cb_G
     * @paramLabel Cb_B
     */
    constructor(Yp: Swift.Float, Cr_R: Swift.Float, Cr_G: Swift.Float, Cb_G: Swift.Float, Cb_B: Swift.Float);
}