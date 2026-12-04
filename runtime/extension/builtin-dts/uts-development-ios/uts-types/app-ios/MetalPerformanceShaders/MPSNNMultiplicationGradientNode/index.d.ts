import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * A representation of a gradient multiplication operator.
 */
export class MPSNNMultiplicationGradientNode extends MetalPerformanceShaders.MPSNNArithmeticGradientNode{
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
}