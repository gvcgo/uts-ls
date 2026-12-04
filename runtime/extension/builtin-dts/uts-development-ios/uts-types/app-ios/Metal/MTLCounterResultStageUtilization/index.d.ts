import * as Swift from 'Swift';
import * as Metal from 'Metal';

/**
 * The result from sampling a stage-utilization counter set.
 */
export class MTLCounterResultStageUtilization{
    /**
     * Initializes a stage utilization result with predetermined values.
     */
    constructor();
    /**
     * Initializes a stage utilization result with predetermined values.
     * @paramLabel totalCycles
     * @paramLabel vertexCycles
     * @paramLabel tessellationCycles
     * @paramLabel postTessellationVertexCycles
     * @paramLabel fragmentCycles
     * @paramLabel renderTargetCycles
     */
    constructor(totalCycles: Swift.UInt64, vertexCycles: Swift.UInt64, tessellationCycles: Swift.UInt64, postTessellationVertexCycles: Swift.UInt64, fragmentCycles: Swift.UInt64, renderTargetCycles: Swift.UInt64);
}