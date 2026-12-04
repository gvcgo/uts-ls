import * as Swift from 'Swift';
import * as Metal from 'Metal';

/**
 * The data layout required for drawing patches via indirect buffer calls.
 */
export class MTLDrawPatchIndirectArguments{
    /**
     * Returns a new data layout for drawing patches via indirect buffer calls, with specified parameters.
     */
    constructor();
    /**
     * Returns a new data layout for drawing patches via indirect buffer calls, with specified parameters.
     * @paramLabel patchCount
     * @paramLabel instanceCount
     * @paramLabel patchStart
     * @paramLabel baseInstance
     */
    constructor(patchCount: Swift.UInt32, instanceCount: Swift.UInt32, patchStart: Swift.UInt32, baseInstance: Swift.UInt32);
}