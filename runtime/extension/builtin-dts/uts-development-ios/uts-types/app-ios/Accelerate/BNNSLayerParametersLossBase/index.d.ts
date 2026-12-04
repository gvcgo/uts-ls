import * as Accelerate from 'Accelerate';

/**
 * A structure that contains the parameters of a loss layer.
 */
export class BNNSLayerParametersLossBase{
    /**
     * Returns a new loss layer parameters structure.
     */
    constructor();
    /**
     * Returns a new loss layer parameters structure.
     * @paramLabel function
     * @paramLabel i_desc
     * @paramLabel o_desc
     * @paramLabel reduction
     */
    constructor(_function: Accelerate.BNNSLossFunction, i_desc: Accelerate.BNNSNDArrayDescriptor, o_desc: Accelerate.BNNSNDArrayDescriptor, reduction: Accelerate.BNNSLossReductionFunction);
}