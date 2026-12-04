import * as ObjectiveC from 'ObjectiveC';
import * as MLCompute from 'MLCompute';
import * as Swift from 'Swift';

/**
 * A configuration object you use to create an embedding layer.
 */
export class MLCEmbeddingDescriptor extends ObjectiveC.NSObject{
    /**
     * A Boolean that indicates whether the layer scales gradients by the inverse of the frequency of words in batch before the weight update.
     */
    scalesGradientByFrequency: Swift.Bool
    /**
     * The size of the dictionary.
     */
    embeddingCount: Swift.Int
    /**
     * The dimension of embedding vectors.
     */
    embeddingDimension: Swift.Int
    /**
     * An unsigned integer value that, if set, causes the layer to initialize the embedding vector at that index to zero.
     */
    paddingIndex: Swift.Int
    /**
     * A float value that, if set, causes the layer to renormalize the selected embedding vectors to have an Lp norm less than this value.
     */
    maximumNorm: Swift.Float
    /**
     * The p of the Lp norm.
     */
    pNorm: Swift.Float
    /**
     * Creates an embedding descriptor with the size and dimension of embedding vectors, padding index, and norm and scaling options that you specify.
     * @paramLabel embeddingCount
     * @paramLabel embeddingDimension
     */
    constructor(embeddingCount: Swift.Int, embeddingDimension: Swift.Int);
    /**
     * Creates an embedding descriptor with the size and dimension of embedding vectors, padding index, and norm and scaling options that you specify.
     * @paramLabel embeddingCount
     * @paramLabel embeddingDimension
     * @paramLabel paddingIndex
     * @paramLabel maximumNorm
     * @paramLabel pNorm
     * @paramLabel scalesGradientByFrequency
     */
    constructor(embeddingCount: Swift.Int, embeddingDimension: Swift.Int, paddingIndex: Swift.Int, maximumNorm: Swift.Float, pNorm: Swift.Float, scalesGradientByFrequency: Swift.Bool);
}