import * as Swift from 'Swift';
import * as Accelerate from 'Accelerate';

/**
 * A structure that contains the parameters of a long short-term memory (LSTM) layer.
 */
export class BNNSLayerParametersLSTM{
    /**
     * Returns a new long short-term memory (LSTM) parameters structure.
     */
    constructor();
    /**
     * Returns a new long short-term memory (LSTM) parameters structure.
     * @paramLabel input_size
     * @paramLabel hidden_size
     * @paramLabel batch_size
     * @paramLabel num_layers
     * @paramLabel seq_len
     * @paramLabel dropout
     * @paramLabel lstm_flags
     * @paramLabel sequence_descriptor
     * @paramLabel input_descriptor
     * @paramLabel output_descriptor
     * @paramLabel input_gate
     * @paramLabel forget_gate
     * @paramLabel candidate_gate
     * @paramLabel output_gate
     * @paramLabel hidden_activation
     */
    constructor(input_size: Swift.Int, hidden_size: Swift.Int, batch_size: Swift.Int, num_layers: Swift.Int, seq_len: Swift.Int, dropout: Swift.Float, lstm_flags: Swift.UInt32, sequence_descriptor: Accelerate.BNNSNDArrayDescriptor, input_descriptor: Accelerate.BNNSLSTMDataDescriptor, output_descriptor: Accelerate.BNNSLSTMDataDescriptor, input_gate: Accelerate.BNNSLSTMGateDescriptor, forget_gate: Accelerate.BNNSLSTMGateDescriptor, candidate_gate: Accelerate.BNNSLSTMGateDescriptor, output_gate: Accelerate.BNNSLSTMGateDescriptor, hidden_activation: Accelerate.BNNSActivation);
}