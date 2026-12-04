import * as ObjectiveC from 'ObjectiveC';
import * as MLCompute from 'MLCompute';

/**
 * A layer that connects each input to each output within its layer.
 */
export class MLCFullyConnectedLayer extends MLCompute.MLCLayer{
    /**
     * The configuration object you use to create the fully connected layer.
     */
    descriptor: MLCompute.MLCConvolutionDescriptor
    /**
     * The weights tensor you use for the fully connected layer.
     */
    weights: MLCompute.MLCTensor
    /**
     * The biases tensor you use for the fully connected layer.
     */
    biases: MLCompute.MLCTensor
    /**
     * The weights tensor parameter you use for optimizer updates.
     */
    weightsParameter: MLCompute.MLCTensorParameter
    /**
     * The biases tensor parameter you use for optimizer updates.
     */
    biasesParameter: MLCompute.MLCTensorParameter
    /**
     * Creates a fully connected layer with the weights, biases, and convolution descriptor you specify.
     * @paramLabel weights
     * @paramLabel biases
     * @paramLabel descriptor
     */
    constructor(weights: MLCompute.MLCTensor, biases: MLCompute.MLCTensor, descriptor: MLCompute.MLCConvolutionDescriptor);
}