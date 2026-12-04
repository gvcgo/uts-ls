import * as Swift from 'Swift';
import * as Accelerate from 'Accelerate';

/**
 * A structure that contains the parameters of a resize layer.
 */
export class BNNSLayerParametersResize{
    /**
     * Returns a new resize-layer parameters structure.
     */
    constructor();
    /**
     * Returns a new resize-layer parameters structure.
     * @paramLabel method
     * @paramLabel i_desc
     * @paramLabel o_desc
     * @paramLabel align_corners
     */
    constructor(method: Accelerate.BNNSInterpolationMethod, i_desc: Accelerate.BNNSNDArrayDescriptor, o_desc: Accelerate.BNNSNDArrayDescriptor, align_corners: Swift.Bool);
}