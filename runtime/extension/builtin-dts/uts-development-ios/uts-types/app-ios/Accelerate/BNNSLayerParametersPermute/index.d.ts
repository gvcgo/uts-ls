import * as Swift from 'Swift';
import * as Accelerate from 'Accelerate';

/**
 * A structure that contains the parameters of a permute layer.
 */
export class BNNSLayerParametersPermute{
    /**
     * Returns a new permute layer parameters structure.
     */
    constructor();
    /**
     * Returns a new permute layer parameters structure.
     * @paramLabel i_desc
     * @paramLabel o_desc
     * @paramLabel permutation
     */
    constructor(i_desc: Accelerate.BNNSNDArrayDescriptor, o_desc: Accelerate.BNNSNDArrayDescriptor, permutation: [Swift.Int, Swift.Int, Swift.Int, Swift.Int, Swift.Int, Swift.Int, Swift.Int, Swift.Int]);
}