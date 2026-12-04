import * as Swift from 'Swift';
import * as VideoToolbox from 'VideoToolbox';

/**
 * A structure that represents a 32-bit integer size value.
 */
export class VTInt32Size{
    /**
     * Creates a size with a width and height.
     */
    constructor();
    /**
     * Creates a size with a width and height.
     * @paramLabel width
     * @paramLabel height
     */
    constructor(width: Swift.Int32, height: Swift.Int32);
}