import * as Swift from 'Swift';
import * as Accelerate from 'Accelerate';

/**
 * Constants that define the convention to specify the four bounding box coordinates for crop-resize operations.
 */
export class BNNSBoxCoordinateMode{
    /**
     * @paramLabel _
     */
    constructor(param1: Swift.UInt32);
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt32);
    rawValue: Swift.UInt32
}