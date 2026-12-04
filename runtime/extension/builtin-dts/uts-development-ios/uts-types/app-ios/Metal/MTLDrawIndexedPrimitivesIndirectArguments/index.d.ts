import * as Swift from 'Swift';
import * as Metal from 'Metal';

/**
 * The data layout required for drawing indexed primitives via indirect buffer calls.
 */
export class MTLDrawIndexedPrimitivesIndirectArguments{
    /**
     * Returns a new data layout for drawing indexed primitives via indirect buffer calls, with specified parameters.
     */
    constructor();
    /**
     * Returns a new data layout for drawing indexed primitives via indirect buffer calls, with specified parameters.
     * @paramLabel indexCount
     * @paramLabel instanceCount
     * @paramLabel indexStart
     * @paramLabel baseVertex
     * @paramLabel baseInstance
     */
    constructor(indexCount: Swift.UInt32, instanceCount: Swift.UInt32, indexStart: Swift.UInt32, baseVertex: Swift.Int32, baseInstance: Swift.UInt32);
}