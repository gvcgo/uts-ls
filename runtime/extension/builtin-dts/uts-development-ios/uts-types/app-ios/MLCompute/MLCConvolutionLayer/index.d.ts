import * as ObjectiveC from 'ObjectiveC';
import * as MLCompute from 'MLCompute';

/**
 * A layer that applies a convolution over a signal.
 */
export class MLCConvolutionLayer extends MLCompute.MLCLayer{
    /**
     * The configuration object you use to create the convolution layer.
     */
    descriptor: MLCompute.MLCConvolutionDescriptor
    /**
     * The weights tensor you use for the convolution layer.
     */
    weights: MLCompute.MLCTensor
    /**
     * The biases tensor you use for the convolution layer.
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
     * Creates a convolution layer with the weights, biases, and descriptor you specify.
     * @paramLabel weights
     * @paramLabel biases
     * @paramLabel descriptor
     */
    constructor(weights: MLCompute.MLCTensor, biases: MLCompute.MLCTensor, descriptor: MLCompute.MLCConvolutionDescriptor);
}