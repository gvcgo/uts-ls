import * as Accelerate from 'Accelerate';

/**
 * A structure that contains the input-output, hidden, and cell state n-dimensional array descriptors for a long short-term memory (LSTM) layer.
 */
export class BNNSLSTMDataDescriptor{
    /**
     * Returns a new long short-term memory (LSTM) data descriptor structure.
     */
    constructor();
    /**
     * Returns a new long short-term memory (LSTM) data descriptor structure.
     * @paramLabel data_desc
     * @paramLabel hidden_desc
     * @paramLabel cell_state_desc
     */
    constructor(data_desc: Accelerate.BNNSNDArrayDescriptor, hidden_desc: Accelerate.BNNSNDArrayDescriptor, cell_state_desc: Accelerate.BNNSNDArrayDescriptor);
}