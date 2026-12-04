import * as Swift from 'Swift';
import * as Accelerate from 'Accelerate';

/**
 * A structure containing pooling layer parameters.
 */
export class BNNSPoolingLayerParameters{
    /**
     * Returns a new pooling layer parameters structure
     */
    constructor();
    /**
     * Returns a new pooling layer parameters structure
     * @paramLabel x_stride
     * @paramLabel y_stride
     * @paramLabel x_padding
     * @paramLabel y_padding
     * @paramLabel k_width
     * @paramLabel k_height
     * @paramLabel in_channels
     * @paramLabel out_channels
     * @paramLabel pooling_function
     * @paramLabel bias
     * @paramLabel activation
     */
    constructor(x_stride: Swift.Int, y_stride: Swift.Int, x_padding: Swift.Int, y_padding: Swift.Int, k_width: Swift.Int, k_height: Swift.Int, in_channels: Swift.Int, out_channels: Swift.Int, pooling_function: Accelerate.BNNSPoolingFunction, bias: Accelerate.BNNSLayerData, activation: Accelerate.BNNSActivation);
    /**
     * Returns a new pooling layer parameters structure
     * @paramLabel x_stride
     * @paramLabel y_stride
     * @paramLabel x_padding
     * @paramLabel y_padding
     * @paramLabel k_width
     * @paramLabel k_height
     * @paramLabel in_channels
     * @paramLabel out_channels
     * @paramLabel pooling_function
     */
    constructor(x_stride: Swift.Int, y_stride: Swift.Int, x_padding: Swift.Int, y_padding: Swift.Int, k_width: Swift.Int, k_height: Swift.Int, in_channels: Swift.Int, out_channels: Swift.Int, pooling_function: Accelerate.BNNSPoolingFunction);
}