import * as Swift from 'Swift';
import * as Metal from 'Metal';

/**
 * The data layout required for drawing primitives via indirect buffer calls.
 */
export class MTLDrawPrimitivesIndirectArguments{
    /**
     * Returns a new data layout for drawing primitives via indirect buffer calls, with specified parameters.
     */
    constructor();
    /**
     * Returns a new data layout for drawing primitives via indirect buffer calls, with specified parameters.
     * @paramLabel vertexCount
     * @paramLabel instanceCount
     * @paramLabel vertexStart
     * @paramLabel baseInstance
     */
    constructor(vertexCount: Swift.UInt32, instanceCount: Swift.UInt32, vertexStart: Swift.UInt32, baseInstance: Swift.UInt32);
}