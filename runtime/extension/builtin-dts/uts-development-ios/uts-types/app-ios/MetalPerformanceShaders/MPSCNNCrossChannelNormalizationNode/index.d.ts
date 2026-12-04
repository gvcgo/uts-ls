import * as ObjectiveC from 'ObjectiveC';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';
import * as Swift from 'Swift';

/**
 * A representation of a normalization kernel across feature channels.
 */
export class MPSCNNCrossChannelNormalizationNode extends MetalPerformanceShaders.MPSCNNNormalizationNode{
    kernelSizeInFeatureChannels: Swift.Int
    /**
     * @paramLabel source
     * @paramLabel kernelSize
     */
    constructor(source: MetalPerformanceShaders.MPSNNImageNode, kernelSize: Swift.Int);
    /**
     * @paramLabel source
     */
    constructor(source: MetalPerformanceShaders.MPSNNImageNode);
}