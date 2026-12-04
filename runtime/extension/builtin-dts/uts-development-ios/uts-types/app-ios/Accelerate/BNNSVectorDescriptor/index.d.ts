import * as Swift from 'Swift';
import * as Accelerate from 'Accelerate';

export class BNNSVectorDescriptor{
    constructor();
    /**
     * @paramLabel size
     * @paramLabel data_type
     * @paramLabel data_scale
     * @paramLabel data_bias
     */
    constructor(size: Swift.Int, data_type: Accelerate.BNNSDataType, data_scale: Swift.Float, data_bias: Swift.Float);
    /**
     * @paramLabel size
     * @paramLabel data_type
     */
    constructor(size: Swift.Int, data_type: Accelerate.BNNSDataType);
}