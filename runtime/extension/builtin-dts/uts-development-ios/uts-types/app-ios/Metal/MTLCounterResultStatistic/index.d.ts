import * as Swift from 'Swift';
import * as Metal from 'Metal';

/**
 * The result from sampling a statistics counter set.
 */
export class MTLCounterResultStatistic{
    /**
     * Initializes a statistics result with predetermined values.
     */
    constructor();
    /**
     * Initializes a statistics result with predetermined values.
     * @paramLabel tessellationInputPatches
     * @paramLabel vertexInvocations
     * @paramLabel postTessellationVertexInvocations
     * @paramLabel clipperInvocations
     * @paramLabel clipperPrimitivesOut
     * @paramLabel fragmentInvocations
     * @paramLabel fragmentsPassed
     * @paramLabel computeKernelInvocations
     */
    constructor(tessellationInputPatches: Swift.UInt64, vertexInvocations: Swift.UInt64, postTessellationVertexInvocations: Swift.UInt64, clipperInvocations: Swift.UInt64, clipperPrimitivesOut: Swift.UInt64, fragmentInvocations: Swift.UInt64, fragmentsPassed: Swift.UInt64, computeKernelInvocations: Swift.UInt64);
}