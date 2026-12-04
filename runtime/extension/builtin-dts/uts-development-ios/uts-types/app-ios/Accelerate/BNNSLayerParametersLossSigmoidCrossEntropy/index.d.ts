import * as Swift from 'Swift';
import * as Accelerate from 'Accelerate';

/**
 * A structure that contains the parameters of a sigmoid cross entropy loss layer.
 */
export class BNNSLayerParametersLossSigmoidCrossEntropy{
    /**
     * Returns a new sigmoid cross entropy loss layer parameters structure.
     */
    constructor();
    /**
     * Returns a new sigmoid cross entropy loss layer parameters structure.
     * @paramLabel function
     * @paramLabel i_desc
     * @paramLabel o_desc
     * @paramLabel reduction
     * @paramLabel label_smooth
     */
    constructor(_function: Accelerate.BNNSLossFunction, i_desc: Accelerate.BNNSNDArrayDescriptor, o_desc: Accelerate.BNNSNDArrayDescriptor, reduction: Accelerate.BNNSLossReductionFunction, label_smooth: Swift.Float);
}