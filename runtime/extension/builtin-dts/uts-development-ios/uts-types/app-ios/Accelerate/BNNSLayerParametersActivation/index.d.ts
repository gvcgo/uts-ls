import * as Swift from 'Swift';
import * as Accelerate from 'Accelerate';

/**
 * A set of parameters that define an activation layer.
 */
export class BNNSLayerParametersActivation{
    /**
     * Returns a new activation layer parameters structure from the supplied descriptors, activation function, and axis flags.
     */
    constructor();
    /**
     * Returns a new activation layer parameters structure from the supplied descriptors, activation function, and axis flags.
     * @paramLabel i_desc
     * @paramLabel o_desc
     * @paramLabel activation
     * @paramLabel axis_flags
     */
    constructor(i_desc: Accelerate.BNNSNDArrayDescriptor, o_desc: Accelerate.BNNSNDArrayDescriptor, activation: Accelerate.BNNSActivation, axis_flags: Swift.UInt32);
}