import * as ObjectiveC from 'ObjectiveC';
import * as MLCompute from 'MLCompute';
import * as Swift from 'Swift';

/**
 * A configuration object you use to create a multi-head attention layer.
 */
export class MLCMultiheadAttentionDescriptor extends ObjectiveC.NSObject{
    /**
     * The model or embedding dimension.
     */
    modelDimension: Swift.Int
    /**
     * The total dimension of key space, which must be divisible by the number of heads.
     */
    keyDimension: Swift.Int
    /**
     * The total dimension of value space, which must be divisible by the number of heads.
     */
    valueDimension: Swift.Int
    /**
     * The number of parallel attention heads.
     */
    headCount: Swift.Int
    /**
     * The dropout rate you apply to the output projection weights.
     */
    dropout: Swift.Float
    /**
     * A Boolean that specifies whether you add a bias to query, key, value, and output projections.
     */
    hasBiases: Swift.Bool
    /**
     * A Boolean that specifies whether you add an array of biases to key and value, respectively.
     */
    hasAttentionBiases: Swift.Bool
    /**
     * A Boolean that specifies whether you add a row of zeros to projected key and value.
     */
    addsZeroAttention: Swift.Bool
    /**
     * Creates a multi-head attention descriptor with the dimensions, number of attention heads, dropout rate, and bias and padding options you specify.
     * @paramLabel modelDimension
     * @paramLabel keyDimension
     * @paramLabel valueDimension
     * @paramLabel headCount
     * @paramLabel dropout
     * @paramLabel hasBiases
     * @paramLabel hasAttentionBiases
     * @paramLabel addsZeroAttention
     */
    constructor(modelDimension: Swift.Int, keyDimension: Swift.Int, valueDimension: Swift.Int, headCount: Swift.Int, dropout: Swift.Float, hasBiases: Swift.Bool, hasAttentionBiases: Swift.Bool, addsZeroAttention: Swift.Bool);
    /**
     * Creates a multi-head attention descriptor with the dimensions, number of attention heads, dropout rate, and bias and padding options you specify.
     * @paramLabel modelDimension
     * @paramLabel headCount
     */
    constructor(modelDimension: Swift.Int, headCount: Swift.Int);
}