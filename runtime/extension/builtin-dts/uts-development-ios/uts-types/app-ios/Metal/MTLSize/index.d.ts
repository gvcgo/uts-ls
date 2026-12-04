import * as Swift from 'Swift';
import * as Metal from 'Metal';

/**
 * The dimensions of an object.
 */
export class MTLSize{
    /**
     * Initializes a size for an object with the specified dimensions.
     */
    constructor();
    /**
     * Initializes a size for an object with the specified dimensions.
     * @paramLabel width
     * @paramLabel height
     * @paramLabel depth
     */
    constructor(width: Swift.Int, height: Swift.Int, depth: Swift.Int);
}