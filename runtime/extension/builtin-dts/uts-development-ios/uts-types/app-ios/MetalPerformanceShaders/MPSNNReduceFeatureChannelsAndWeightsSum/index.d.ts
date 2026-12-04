import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Metal from 'Metal';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';
import * as Swift from 'Swift';

/**
 * A reduction filter that returns the weighted sum of all values for each feature channel in an image.
 */
export class MPSNNReduceFeatureChannelsAndWeightsSum extends MetalPerformanceShaders.MPSNNReduceBinary{
    doWeightedSumByNonZeroWeights: Swift.Bool
    /**
     * @paramLabel device
     */
    constructor(device: Metal.MTLDevice);
    /**
     * @paramLabel device
     * @paramLabel doWeightedSumByNonZeroWeights
     */
    constructor(device: Metal.MTLDevice, doWeightedSumByNonZeroWeights: Swift.Bool);
    /**
     * @paramLabel coder
     * @paramLabel device
     */
    constructor(coder: Foundation.NSCoder, device: Metal.MTLDevice);
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    constructor();
}