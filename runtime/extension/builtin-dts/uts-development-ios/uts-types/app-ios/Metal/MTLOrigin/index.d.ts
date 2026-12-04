import * as Swift from 'Swift';
import * as Metal from 'Metal';

/**
 * The coordinates for the front upper-left corner of a region.
 */
export class MTLOrigin{
    /**
     * Initializes a new origin with the specified coordinates.
     */
    constructor();
    /**
     * Initializes a new origin with the specified coordinates.
     * @paramLabel x
     * @paramLabel y
     * @paramLabel z
     */
    constructor(x: Swift.Int, y: Swift.Int, z: Swift.Int);
}