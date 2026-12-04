import * as Swift from 'Swift';
import * as Accelerate from 'Accelerate';

/**
 * A structure that contains the parameters of an embedding layer.
 */
export class BNNSLayerParametersEmbedding{
    /**
     * Returns a new embedding layer parameters structure from the specified parameters.
     */
    constructor();
    /**
     * Returns a new embedding layer parameters structure from the specified parameters.
     * @paramLabel flags
     * @paramLabel i_desc
     * @paramLabel o_desc
     * @paramLabel dictionary
     * @paramLabel padding_idx
     * @paramLabel max_norm
     * @paramLabel norm_type
     */
    constructor(flags: Accelerate.BNNSEmbeddingFlags, i_desc: Accelerate.BNNSNDArrayDescriptor, o_desc: Accelerate.BNNSNDArrayDescriptor, dictionary: Accelerate.BNNSNDArrayDescriptor, padding_idx: Swift.Int, max_norm: Swift.Float, norm_type: Swift.Float);
}