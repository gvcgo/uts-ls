import * as Swift from 'Swift';
import * as Accelerate from 'Accelerate';

/**
 * A structure that contains the parameters of a multihead attention layer.
 */
export class BNNSLayerParametersMultiheadAttention{
    /**
     * Returns a new multihead attention layer parameters structure.
     */
    constructor();
    /**
     * Returns a new multihead attention layer parameters structure.
     * @paramLabel query
     * @paramLabel key
     * @paramLabel value
     * @paramLabel add_zero_attn
     * @paramLabel key_attn_bias
     * @paramLabel value_attn_bias
     * @paramLabel output
     * @paramLabel dropout
     * @paramLabel seed
     */
    constructor(query: Accelerate.BNNSMHAProjectionParameters, key: Accelerate.BNNSMHAProjectionParameters, value: Accelerate.BNNSMHAProjectionParameters, add_zero_attn: Swift.Bool, key_attn_bias: Accelerate.BNNSNDArrayDescriptor, value_attn_bias: Accelerate.BNNSNDArrayDescriptor, output: Accelerate.BNNSMHAProjectionParameters, dropout: Swift.Float, seed: Swift.UInt32);
}