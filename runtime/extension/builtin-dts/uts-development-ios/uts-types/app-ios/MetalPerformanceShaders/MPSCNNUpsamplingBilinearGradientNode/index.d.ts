import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * A representation of a gradient bilinear spatial upsampling filter.
 */
export class MPSCNNUpsamplingBilinearGradientNode extends MetalPerformanceShaders.MPSNNGradientFilterNode{
    /**
     * @paramLabel sourceGradient
     * @paramLabel sourceImage
     * @paramLabel gradientState
     * @paramLabel scaleFactorX
     * @paramLabel scaleFactorY
     */
    constructor(sourceGradient: MetalPerformanceShaders.MPSNNImageNode, sourceImage: MetalPerformanceShaders.MPSNNImageNode, gradientState: MetalPerformanceShaders.MPSNNGradientStateNode, scaleFactorX: Swift.Double, scaleFactorY: Swift.Double);
    scaleFactorX: Swift.Double
    scaleFactorY: Swift.Double
}