import * as ObjectiveC from 'ObjectiveC';
import * as Metal from 'Metal';
import * as Swift from 'Swift';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * A representation of a gradient dropout filter.
 */
export class MPSCNNDropoutGradientNode extends MetalPerformanceShaders.MPSNNGradientFilterNode{
    /**
     * @paramLabel sourceGradient
     * @paramLabel sourceImage
     * @paramLabel gradientState
     * @paramLabel keepProbability
     * @paramLabel seed
     * @paramLabel maskStrideInPixels
     */
    constructor(sourceGradient: MetalPerformanceShaders.MPSNNImageNode, sourceImage: MetalPerformanceShaders.MPSNNImageNode, gradientState: MetalPerformanceShaders.MPSNNGradientStateNode, keepProbability: Swift.Float, seed: Swift.Int, maskStrideInPixels: Metal.MTLSize);
    keepProbability: Swift.Float
    seed: Swift.Int
    maskStrideInPixels: Metal.MTLSize
}