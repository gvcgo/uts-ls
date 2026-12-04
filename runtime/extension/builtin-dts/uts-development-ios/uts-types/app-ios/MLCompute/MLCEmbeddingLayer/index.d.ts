import * as ObjectiveC from 'ObjectiveC';
import * as MLCompute from 'MLCompute';

/**
 * A layer that stores a word embedding.
 */
export class MLCEmbeddingLayer extends MLCompute.MLCLayer{
    /**
     * The configuration object you use to create the embedding layer.
     */
    descriptor: MLCompute.MLCEmbeddingDescriptor
    /**
     * The weights tensor that contains the word embedding.
     */
    weights: MLCompute.MLCTensor
    /**
     * The tensor parameter that describes the weights for the optimizer update.
     */
    weightsParameter: MLCompute.MLCTensorParameter
    /**
     * Creates an embedding layer with the descriptor and word embedding weights tensor you specify.
     * @paramLabel descriptor
     * @paramLabel weights
     */
    constructor(descriptor: MLCompute.MLCEmbeddingDescriptor, weights: MLCompute.MLCTensor);
}