import * as Swift from 'Swift';
import * as VideoToolbox from 'VideoToolbox';

/**
 * A structure that represents a 32-bit integer point value.
 */
export class VTInt32Point{
    /**
     * Creates a point with coordinates specified as integer values.
     */
    constructor();
    /**
     * Creates a point with coordinates specified as integer values.
     * @paramLabel x
     * @paramLabel y
     */
    constructor(x: Swift.Int32, y: Swift.Int32);
}