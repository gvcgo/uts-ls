import * as Swift from 'Swift';
import * as Accelerate from 'Accelerate';

/**
 * A structure that contains the parameters of a padding layer.
 */
export class BNNSLayerParametersPadding{
    /**
     * Returns a new padding-layer parameters structure.
     */
    constructor();
    /**
     * Returns a new padding-layer parameters structure.
     * @paramLabel i_desc
     * @paramLabel o_desc
     * @paramLabel padding_size
     * @paramLabel padding_mode
     * @paramLabel padding_value
     */
    constructor(i_desc: Accelerate.BNNSNDArrayDescriptor, o_desc: Accelerate.BNNSNDArrayDescriptor, padding_size: [[Swift.Int, Swift.Int], [Swift.Int, Swift.Int], [Swift.Int, Swift.Int], [Swift.Int, Swift.Int], [Swift.Int, Swift.Int], [Swift.Int, Swift.Int], [Swift.Int, Swift.Int], [Swift.Int, Swift.Int]], padding_mode: Accelerate.BNNSPaddingMode, padding_value: Swift.UInt32);
}