import * as Swift from 'Swift';
import * as Metal from 'Metal';

/**
 * The data layout required for the arguments needed to specify the stage-in region.
 */
export class MTLStageInRegionIndirectArguments{
    constructor();
    /**
     * @paramLabel stageInOrigin
     * @paramLabel stageInSize
     */
    constructor(stageInOrigin: [Swift.UInt32, Swift.UInt32, Swift.UInt32], stageInSize: [Swift.UInt32, Swift.UInt32, Swift.UInt32]);
}