import * as Accelerate from 'Accelerate';

/**
 * A structure that contains the inputs and output of an arithmetic operation with two inputs.
 */
export class BNNSArithmeticBinary{
    /**
     * Returns a new arithmetic structure that takes two inputs.
     */
    constructor();
    /**
     * Returns a new arithmetic structure that takes two inputs.
     * @paramLabel in1
     * @paramLabel in1_type
     * @paramLabel in2
     * @paramLabel in2_type
     * @paramLabel out
     * @paramLabel out_type
     */
    constructor(in1: Accelerate.BNNSNDArrayDescriptor, in1_type: Accelerate.BNNSDescriptorType, in2: Accelerate.BNNSNDArrayDescriptor, in2_type: Accelerate.BNNSDescriptorType, out: Accelerate.BNNSNDArrayDescriptor, out_type: Accelerate.BNNSDescriptorType);
}