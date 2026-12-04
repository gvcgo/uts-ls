import * as Swift from 'Swift';
import * as Metal from 'Metal';

/**
 * A rectangle for the scissor fragment test.
 */
export class MTLScissorRect{
    constructor();
    /**
     * @paramLabel x
     * @paramLabel y
     * @paramLabel width
     * @paramLabel height
     */
    constructor(x: Swift.Int, y: Swift.Int, width: Swift.Int, height: Swift.Int);
}