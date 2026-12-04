import * as ObjectiveC from 'ObjectiveC';
import * as MLCompute from 'MLCompute';

/**
 * A multihead, scaled dot-product attention layer that attends to one or more entries in the input key-value pairs.
 */
export class MLCMultiheadAttentionLayer extends MLCompute.MLCLayer{
    /**
     * The configuration object you use to create the multi-head attention layer.
     */
    descriptor: MLCompute.MLCMultiheadAttentionDescriptor
    /**
     * The array of weights you use for query, key, value, and output projections.
     */
    weights: MLCompute.MLCTensor[]
    /**
     * The array of biases you use for query, key, value, and output projections.
     */
    biases: MLCompute.MLCTensor[]
    /**
     * The array of attention biases you use for key and value.
     */
    attentionBiases: MLCompute.MLCTensor[]
    /**
     * The array of weights tensor parameters you use for optimizer updates.
     */
    weightsParameters: MLCompute.MLCTensorParameter[]
    /**
     * The array of biases tensor parameters you use for optimizer updates.
     */
    biasesParameters: MLCompute.MLCTensorParameter[]
    /**
     * Creates a multi-head attention layer with the descriptor, weights, and biases you specify.
     * @paramLabel descriptor
     * @paramLabel weights
     * @paramLabel biases
     * @paramLabel attentionBiases
     */
    constructor(descriptor: MLCompute.MLCMultiheadAttentionDescriptor, weights: MLCompute.MLCTensor[], biases: MLCompute.MLCTensor[], attentionBiases: MLCompute.MLCTensor[]);
}