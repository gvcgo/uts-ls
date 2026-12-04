import * as Swift from 'Swift';
import * as Metal from 'Metal';

/**
 * The size and alignment of a resource, in bytes.
 */
export class MTLSizeAndAlign{
    /**
     * Creates a new instance initialized to the given values.
     */
    constructor();
    /**
     * Creates a new instance initialized to the given values.
     * @paramLabel size
     * @paramLabel align
     */
    constructor(size: Swift.Int, align: Swift.Int);
}