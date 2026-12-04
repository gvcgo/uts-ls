import * as Swift from 'Swift';
import * as Accelerate from 'Accelerate';

/**
 * A structure that contains the parameters of a quantization layer.
 */
export class BNNSLayerParametersQuantization{
    /**
     * Returns a new quantization layer parameters structure using the supplied parameters.
     */
    constructor();
    /**
     * Returns a new quantization layer parameters structure using the supplied parameters.
     * @paramLabel axis_mask
     * @paramLabel function
     * @paramLabel i_desc
     * @paramLabel o_desc
     * @paramLabel scale
     * @paramLabel bias
     */
    constructor(axis_mask: Swift.Int, _function: Accelerate.BNNSQuantizerFunction, i_desc: Accelerate.BNNSNDArrayDescriptor, o_desc: Accelerate.BNNSNDArrayDescriptor, scale: Accelerate.BNNSNDArrayDescriptor, bias: Accelerate.BNNSNDArrayDescriptor);
}