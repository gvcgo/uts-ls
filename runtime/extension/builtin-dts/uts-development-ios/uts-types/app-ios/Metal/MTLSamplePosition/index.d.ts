import * as Swift from 'Swift';
import * as Metal from 'Metal';

/**
 * A sample position on a subpixel grid. 
 */
export class MTLSamplePosition{
    /**
     * Returns a new sample position on a subpixel grid at specified coordinates.
     */
    constructor();
    /**
     * Returns a new sample position on a subpixel grid at specified coordinates.
     * @paramLabel x
     * @paramLabel y
     */
    constructor(x: Swift.Float, y: Swift.Float);
}