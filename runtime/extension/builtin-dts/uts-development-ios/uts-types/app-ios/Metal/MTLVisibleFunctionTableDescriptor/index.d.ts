import * as ObjectiveC from 'ObjectiveC';
import * as Metal from 'Metal';
import * as Swift from 'Swift';

/**
 * A specification of how to create a visible function table.
 */
export class MTLVisibleFunctionTableDescriptor extends ObjectiveC.NSObject{
    /**
     * The number of entries in the function table.
     */
    functionCount: Swift.Int
    constructor();
}