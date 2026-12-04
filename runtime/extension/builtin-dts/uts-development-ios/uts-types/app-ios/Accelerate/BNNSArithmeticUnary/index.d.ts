import * as Accelerate from 'Accelerate';

/**
 * A structure that contains the input and output of an arithmetic operation with a single input.
 */
export class BNNSArithmeticUnary{
    /**
     * Returns a new arithmetic structure that takes a single input.
     */
    constructor();
    /**
     * Returns a new arithmetic structure that takes a single input.
     * @paramLabel in
     * @paramLabel in_type
     * @paramLabel out
     * @paramLabel out_type
     */
    constructor(_in: Accelerate.BNNSNDArrayDescriptor, in_type: Accelerate.BNNSDescriptorType, out: Accelerate.BNNSNDArrayDescriptor, out_type: Accelerate.BNNSDescriptorType);
}