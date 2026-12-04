import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * Virtual base class for basic arithmetic nodes.
 */
export class MPSNNBinaryArithmeticNode extends MetalPerformanceShaders.MPSNNFilterNode{
    /**
     * @paramLabel sources
     */
    constructor(sources: MetalPerformanceShaders.MPSNNImageNode[]);
    /**
     * @paramLabel leftSource
     * @paramLabel rightSource
     */
    constructor(leftSource: MetalPerformanceShaders.MPSNNImageNode, rightSource: MetalPerformanceShaders.MPSNNImageNode);
    gradientClass(): Swift.AnyObject.Type;
    /**
     * @paramLabel withSources
     */
    gradientFilters(withSources: MetalPerformanceShaders.MPSNNImageNode[]): MetalPerformanceShaders.MPSNNGradientFilterNode[];
    primaryScale: Swift.Float
    secondaryScale: Swift.Float
    bias: Swift.Float
    primaryStrideInPixelsX: Swift.Int
    primaryStrideInPixelsY: Swift.Int
    primaryStrideInFeatureChannels: Swift.Int
    secondaryStrideInPixelsX: Swift.Int
    secondaryStrideInPixelsY: Swift.Int
    secondaryStrideInFeatureChannels: Swift.Int
    minimumValue: Swift.Float
    maximumValue: Swift.Float
}