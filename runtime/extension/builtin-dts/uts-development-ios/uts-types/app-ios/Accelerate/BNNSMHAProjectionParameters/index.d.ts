import * as Accelerate from 'Accelerate';

/**
 * A structure that contains multihead attention projection parameters.
 */
export class BNNSMHAProjectionParameters{
    /**
     * Returns a new multihead attention projection parameters structure.
     */
    constructor();
    /**
     * Returns a new multihead attention projection parameters structure.
     * @paramLabel target_desc
     * @paramLabel weights
     * @paramLabel bias
     */
    constructor(target_desc: Accelerate.BNNSNDArrayDescriptor, weights: Accelerate.BNNSNDArrayDescriptor, bias: Accelerate.BNNSNDArrayDescriptor);
}