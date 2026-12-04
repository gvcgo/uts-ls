import * as Swift from 'Swift';
import * as Accelerate from 'Accelerate';

export class BNNSDataType{
    /**
     * @paramLabel _
     */
    constructor(param1: Swift.UInt32);
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt32);
    rawValue: Swift.UInt32
    static float16: Accelerate.BNNSDataType
    static float: Accelerate.BNNSDataType
    static int8: Accelerate.BNNSDataType
    static int16: Accelerate.BNNSDataType
    static int32: Accelerate.BNNSDataType
    static indexed8: Accelerate.BNNSDataType
    static uint8: Accelerate.BNNSDataType
    static uint16: Accelerate.BNNSDataType
    static uint32: Accelerate.BNNSDataType
}