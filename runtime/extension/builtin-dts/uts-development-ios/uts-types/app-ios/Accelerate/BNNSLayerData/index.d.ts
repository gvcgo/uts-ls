import * as Swift from 'Swift';
import * as Accelerate from 'Accelerate';

/**
 * A structure containing common layer parameters.
 */
export class BNNSLayerData{
    /**
     * Returns a new layer data structure.
     */
    constructor();
    /**
     * Returns a new layer data structure.
     * @paramLabel data
     * @paramLabel data_type
     * @paramLabel data_scale
     * @paramLabel data_bias
     * @paramLabel data_table
     */
    constructor(data: Swift.UnsafeRawPointer, data_type: Accelerate.BNNSDataType, data_scale: Swift.Float, data_bias: Swift.Float, data_table: Swift.UnsafePointer<Swift.Float>);
    /**
     * Returns a new layer data structure.
     * @paramLabel data
     * @paramLabel data_type
     * @paramLabel data_scale
     * @paramLabel data_bias
     */
    constructor(data: Swift.UnsafeRawPointer, data_type: Accelerate.BNNSDataType, data_scale: Swift.Float, data_bias: Swift.Float);
    static zero: Accelerate.BNNSLayerData
    /**
     * @paramLabel data
     * @paramLabel data_table
     */
    static indexed8(data: Swift.UnsafePointer<Swift.Int8>, data_table: Swift.UnsafePointer<Swift.Float>): Accelerate.BNNSLayerData;
}