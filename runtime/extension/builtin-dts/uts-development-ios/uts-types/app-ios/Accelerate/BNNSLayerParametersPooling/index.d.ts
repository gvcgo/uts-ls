import * as Swift from 'Swift';
import * as Accelerate from 'Accelerate';

/**
 * A structure that contains the parameters of a pooling layer.
 */
export class BNNSLayerParametersPooling{
    /**
     * Returns a new pooling layer parameters structure.
     */
    constructor();
    /**
     * Returns a new pooling layer parameters structure.
     * @paramLabel i_desc
     * @paramLabel o_desc
     * @paramLabel bias
     * @paramLabel activation
     * @paramLabel pooling_function
     * @paramLabel k_width
     * @paramLabel k_height
     * @paramLabel x_stride
     * @paramLabel y_stride
     * @paramLabel x_dilation_stride
     * @paramLabel y_dilation_stride
     * @paramLabel x_padding
     * @paramLabel y_padding
     * @paramLabel pad
     */
    constructor(i_desc: Accelerate.BNNSNDArrayDescriptor, o_desc: Accelerate.BNNSNDArrayDescriptor, bias: Accelerate.BNNSNDArrayDescriptor, activation: Accelerate.BNNSActivation, pooling_function: Accelerate.BNNSPoolingFunction, k_width: Swift.Int, k_height: Swift.Int, x_stride: Swift.Int, y_stride: Swift.Int, x_dilation_stride: Swift.Int, y_dilation_stride: Swift.Int, x_padding: Swift.Int, y_padding: Swift.Int, pad: [Swift.Int, Swift.Int, Swift.Int, Swift.Int]);
}