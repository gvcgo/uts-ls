import * as Swift from 'Swift';
import * as Accelerate from 'Accelerate';

/**
 * A set of parameters that define a Gram matrix layer.
 */
export class BNNSLayerParametersGram{
    /**
     * Returns a new Gram matrix layer parameters structure.
     */
    constructor();
    /**
     * Returns a new Gram matrix layer parameters structure.
     * @paramLabel alpha
     * @paramLabel i_desc
     * @paramLabel o_desc
     */
    constructor(alpha: Swift.Float, i_desc: Accelerate.BNNSNDArrayDescriptor, o_desc: Accelerate.BNNSNDArrayDescriptor);
}