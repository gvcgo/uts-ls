import * as Swift from 'Swift';
import * as Metal from 'Metal';

/**
 * The data layout required for the arguments needed to specify the size of threadgroups.
 */
export class MTLDispatchThreadgroupsIndirectArguments{
    /**
     * Returns a new data layout for dispatching threadgroups via indirect buffer calls, with specified threadgroups per grid.
     */
    constructor();
    /**
     * Returns a new data layout for dispatching threadgroups via indirect buffer calls, with specified threadgroups per grid.
     * @paramLabel threadgroupsPerGrid
     */
    constructor(threadgroupsPerGrid: [Swift.UInt32, Swift.UInt32, Swift.UInt32]);
}