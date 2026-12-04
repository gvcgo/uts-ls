import * as Swift from 'Swift';
import * as Accelerate from 'Accelerate';

/**
 * A 3 x 3 matrix for converting RGB to Y'CbCr.
 */
export class vImage_ARGBToYpCbCrMatrix{
    /**
     * Creates a 3 x 3 zero matrix for converting RGB to Y'CbCr.
     */
    constructor();
    /**
     * Creates a 3 x 3 zero matrix for converting RGB to Y'CbCr.
     * @paramLabel R_Yp
     * @paramLabel G_Yp
     * @paramLabel B_Yp
     * @paramLabel R_Cb
     * @paramLabel G_Cb
     * @paramLabel B_Cb_R_Cr
     * @paramLabel G_Cr
     * @paramLabel B_Cr
     */
    constructor(R_Yp: Swift.Float, G_Yp: Swift.Float, B_Yp: Swift.Float, R_Cb: Swift.Float, G_Cb: Swift.Float, B_Cb_R_Cr: Swift.Float, G_Cr: Swift.Float, B_Cr: Swift.Float);
}