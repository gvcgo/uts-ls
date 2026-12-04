import * as ObjectiveC from 'ObjectiveC';
import * as MLCompute from 'MLCompute';

/**
 * A layer that represents long short-term memory (LSTM) networks.
 */
export class MLCLSTMLayer extends MLCompute.MLCLayer{
    /**
     * The configuration object you use to create the LSTM layer.
     */
    descriptor: MLCompute.MLCLSTMDescriptor
    /**
     * The array of gate activations you use for input, hidden, cell, and output gates.
     */
    gateActivations: MLCompute.MLCActivationDescriptor[]
    /**
     * The output activation descriptor.
     */
    outputResultActivation: MLCompute.MLCActivationDescriptor
    /**
     * The array of tensors that describe the input weights you use for the input, hidden, cell, and output gates.
     */
    inputWeights: MLCompute.MLCTensor[]
    /**
     * The array of tensors that describe the hidden weights you use for the input, hidden, cell, and output gates.
     */
    hiddenWeights: MLCompute.MLCTensor[]
    /**
     * The array of tensors that describe the peephole weights you use for the input, hidden, cell, and output gates.
     */
    peepholeWeights: MLCompute.MLCTensor[]
    /**
     * The array of tensors that describe the bias terms you use for the input, hidden, cell, and output gates.
     */
    biases: MLCompute.MLCTensor[]
    /**
     * The input weights tensor parameters you use for optimizer updates.
     */
    inputWeightsParameters: MLCompute.MLCTensorParameter[]
    /**
     * The hidden weights tensor parameters you use for optimizer updates.
     */
    hiddenWeightsParameters: MLCompute.MLCTensorParameter[]
    /**
     * The peephole weights tensor parameters you use for optimizer updates.
     */
    peepholeWeightsParameters: MLCompute.MLCTensorParameter[]
    /**
     * The biases tensor parameters you use for optimizer updates.
     */
    biasesParameters: MLCompute.MLCTensorParameter[]
    /**
     * Creates an LSTM layer using the descriptor, weights, biases, gate activations, and output result activation that you specify.
     * @paramLabel descriptor
     * @paramLabel inputWeights
     * @paramLabel hiddenWeights
     * @paramLabel biases
     */
    constructor(descriptor: MLCompute.MLCLSTMDescriptor, inputWeights: MLCompute.MLCTensor[], hiddenWeights: MLCompute.MLCTensor[], biases: MLCompute.MLCTensor[]);
    /**
     * Creates an LSTM layer using the descriptor, weights, biases, gate activations, and output result activation that you specify.
     * @paramLabel descriptor
     * @paramLabel inputWeights
     * @paramLabel hiddenWeights
     * @paramLabel peepholeWeights
     * @paramLabel biases
     */
    constructor(descriptor: MLCompute.MLCLSTMDescriptor, inputWeights: MLCompute.MLCTensor[], hiddenWeights: MLCompute.MLCTensor[], peepholeWeights: MLCompute.MLCTensor[], biases: MLCompute.MLCTensor[]);
    /**
     * Creates an LSTM layer using the descriptor, weights, biases, gate activations, and output result activation that you specify.
     * @paramLabel descriptor
     * @paramLabel inputWeights
     * @paramLabel hiddenWeights
     * @paramLabel peepholeWeights
     * @paramLabel biases
     * @paramLabel gateActivations
     * @paramLabel outputResultActivation
     */
    constructor(descriptor: MLCompute.MLCLSTMDescriptor, inputWeights: MLCompute.MLCTensor[], hiddenWeights: MLCompute.MLCTensor[], peepholeWeights: MLCompute.MLCTensor[], biases: MLCompute.MLCTensor[], gateActivations: MLCompute.MLCActivationDescriptor[], outputResultActivation: MLCompute.MLCActivationDescriptor);
}