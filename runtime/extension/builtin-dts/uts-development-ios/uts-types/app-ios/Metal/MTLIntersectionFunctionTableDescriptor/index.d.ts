import * as ObjectiveC from 'ObjectiveC';
import * as Metal from 'Metal';
import * as Swift from 'Swift';

/**
 * A specification of how to create an intersection function table.
 */
export class MTLIntersectionFunctionTableDescriptor extends ObjectiveC.NSObject{
    /**
     * The number of entries in the intersection function table.
     */
    functionCount: Swift.Int
    constructor();
}