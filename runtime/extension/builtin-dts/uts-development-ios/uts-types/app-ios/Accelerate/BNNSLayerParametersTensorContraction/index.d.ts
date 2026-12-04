import * as Swift from 'Swift';
import * as Accelerate from 'Accelerate';

/**
 * A structure that contains the parameters of a tensor-contraction layer.
 */
export class BNNSLayerParametersTensorContraction{
    /**
     * Returns a new tensor-contraction parameters structure.
     * @paramLabel operation
     * @paramLabel alpha
     * @paramLabel beta
     * @paramLabel iA_desc
     * @paramLabel iB_desc
     * @paramLabel o_desc
     */
    constructor(operation: Swift.UnsafePointer<Swift.Int8>, alpha: Swift.Float, beta: Swift.Float, iA_desc: Accelerate.BNNSNDArrayDescriptor, iB_desc: Accelerate.BNNSNDArrayDescriptor, o_desc: Accelerate.BNNSNDArrayDescriptor);
}