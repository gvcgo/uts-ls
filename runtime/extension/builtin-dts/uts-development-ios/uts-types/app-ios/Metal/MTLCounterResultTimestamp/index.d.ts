import * as Swift from 'Swift';
import * as Metal from 'Metal';

/**
 * The result from sampling a timestamp counter set.
 */
export class MTLCounterResultTimestamp{
    /**
     * Initializes a default timestamp with a value.
     */
    constructor();
    /**
     * Initializes a default timestamp with a value.
     * @paramLabel timestamp
     */
    constructor(timestamp: Swift.UInt64);
}