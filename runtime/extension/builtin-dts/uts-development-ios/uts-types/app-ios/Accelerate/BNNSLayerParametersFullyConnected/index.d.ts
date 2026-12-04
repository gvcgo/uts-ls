import * as Accelerate from 'Accelerate';

/**
 * A structure that contains the parameters of a fully connected layer.
 */
export class BNNSLayerParametersFullyConnected{
    /**
     * Returns a new fully connected layer parameters structure.
     */
    constructor();
    /**
     * Returns a new fully connected layer parameters structure.
     * @paramLabel i_desc
     * @paramLabel w_desc
     * @paramLabel o_desc
     * @paramLabel bias
     * @paramLabel activation
     */
    constructor(i_desc: Accelerate.BNNSNDArrayDescriptor, w_desc: Accelerate.BNNSNDArrayDescriptor, o_desc: Accelerate.BNNSNDArrayDescriptor, bias: Accelerate.BNNSNDArrayDescriptor, activation: Accelerate.BNNSActivation);
}