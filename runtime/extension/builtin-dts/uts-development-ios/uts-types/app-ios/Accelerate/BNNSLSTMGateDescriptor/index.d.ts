import * as Accelerate from 'Accelerate';

/**
 * A structure that describes a long short-term memory (LSTM) gate layer.
 */
export class BNNSLSTMGateDescriptor{
    /**
     * Returns a new long short-term memory (LSTM) gate descriptor structure.
     */
    constructor();
    /**
     * Returns a new long short-term memory (LSTM) gate descriptor structure.
     * @paramLabel iw_desc
     * @paramLabel hw_desc
     * @paramLabel cw_desc
     * @paramLabel b_desc
     * @paramLabel activation
     */
    constructor(iw_desc: [Accelerate.BNNSNDArrayDescriptor, Accelerate.BNNSNDArrayDescriptor], hw_desc: Accelerate.BNNSNDArrayDescriptor, cw_desc: Accelerate.BNNSNDArrayDescriptor, b_desc: Accelerate.BNNSNDArrayDescriptor, activation: Accelerate.BNNSActivation);
}