import * as Swift from 'Swift';
import * as Accelerate from 'Accelerate';

export class BNNSImageStackDescriptor{
    constructor();
    /**
     * @paramLabel width
     * @paramLabel height
     * @paramLabel channels
     * @paramLabel row_stride
     * @paramLabel image_stride
     * @paramLabel data_type
     * @paramLabel data_scale
     * @paramLabel data_bias
     */
    constructor(width: Swift.Int, height: Swift.Int, channels: Swift.Int, row_stride: Swift.Int, image_stride: Swift.Int, data_type: Accelerate.BNNSDataType, data_scale: Swift.Float, data_bias: Swift.Float);
    /**
     * @paramLabel width
     * @paramLabel height
     * @paramLabel channels
     * @paramLabel row_stride
     * @paramLabel image_stride
     * @paramLabel data_type
     */
    constructor(width: Swift.Int, height: Swift.Int, channels: Swift.Int, row_stride: Swift.Int, image_stride: Swift.Int, data_type: Accelerate.BNNSDataType);
}