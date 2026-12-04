import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * A representation of the base class for gradient arithmetic operators.
 */
export class MPSNNArithmeticGradientNode extends MetalPerformanceShaders.MPSNNGradientFilterNode{
    /**
     * @paramLabel sourceGradient
     * @paramLabel sourceImage
     * @paramLabel gradientState
     * @paramLabel isSecondarySourceFilter
     */
    constructor(sourceGradient: MetalPerformanceShaders.MPSNNImageNode, sourceImage: MetalPerformanceShaders.MPSNNImageNode, gradientState: MetalPerformanceShaders.MPSNNBinaryGradientStateNode, isSecondarySourceFilter: Swift.Bool);
    /**
     * @paramLabel gradientImages
     * @paramLabel forwardFilter
     * @paramLabel isSecondarySourceFilter
     */
    constructor(gradientImages: MetalPerformanceShaders.MPSNNImageNode[], forwardFilter: MetalPerformanceShaders.MPSNNFilterNode, isSecondarySourceFilter: Swift.Bool);
    primaryScale: Swift.Float
    secondaryScale: Swift.Float
    bias: Swift.Float
    secondaryStrideInPixelsX: Swift.Int
    secondaryStrideInPixelsY: Swift.Int
    secondaryStrideInFeatureChannels: Swift.Int
    minimumValue: Swift.Float
    maximumValue: Swift.Float
    isSecondarySourceFilter: Swift.Bool
}