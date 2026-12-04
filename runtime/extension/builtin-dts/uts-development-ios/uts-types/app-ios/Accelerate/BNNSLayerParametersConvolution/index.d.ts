import * as Swift from 'Swift';
import * as Accelerate from 'Accelerate';

/**
 * A structure that contains the parameters of a convolution layer.
 */
export class BNNSLayerParametersConvolution{
    /**
     * Returns a new convolution layer parameters structure.
     */
    constructor();
    /**
     * Returns a new convolution layer parameters structure.
     * @paramLabel i_desc
     * @paramLabel w_desc
     * @paramLabel o_desc
     * @paramLabel bias
     * @paramLabel activation
     * @paramLabel x_stride
     * @paramLabel y_stride
     * @paramLabel x_dilation_stride
     * @paramLabel y_dilation_stride
     * @paramLabel x_padding
     * @paramLabel y_padding
     * @paramLabel groups
     * @paramLabel pad
     */
    constructor(i_desc: Accelerate.BNNSNDArrayDescriptor, w_desc: Accelerate.BNNSNDArrayDescriptor, o_desc: Accelerate.BNNSNDArrayDescriptor, bias: Accelerate.BNNSNDArrayDescriptor, activation: Accelerate.BNNSActivation, x_stride: Swift.Int, y_stride: Swift.Int, x_dilation_stride: Swift.Int, y_dilation_stride: Swift.Int, x_padding: Swift.Int, y_padding: Swift.Int, groups: Swift.Int, pad: [Swift.Int, Swift.Int, Swift.Int, Swift.Int]);
}