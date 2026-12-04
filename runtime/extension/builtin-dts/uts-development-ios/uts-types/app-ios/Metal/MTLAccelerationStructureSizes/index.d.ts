import * as Swift from 'Swift';
import * as Metal from 'Metal';

/**
 * The expected sizes for a ray-tracing acceleration structure.
 */
export class MTLAccelerationStructureSizes{
    /**
     * Creates an acceleration sizes instance with specific values.
     */
    constructor();
    /**
     * Creates an acceleration sizes instance with specific values.
     * @paramLabel accelerationStructureSize
     * @paramLabel buildScratchBufferSize
     * @paramLabel refitScratchBufferSize
     */
    constructor(accelerationStructureSize: Swift.Int, buildScratchBufferSize: Swift.Int, refitScratchBufferSize: Swift.Int);
}