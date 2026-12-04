import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * A representation of a bilinear spatial upsampling filter.
 */
export class MPSCNNUpsamplingBilinearNode extends MetalPerformanceShaders.MPSNNFilterNode{
    /**
     * @paramLabel source
     * @paramLabel integerScaleFactorX
     * @paramLabel integerScaleFactorY
     */
    constructor(source: MetalPerformanceShaders.MPSNNImageNode, integerScaleFactorX: Swift.Int, integerScaleFactorY: Swift.Int);
    /**
     * @paramLabel source
     * @paramLabel integerScaleFactorX
     * @paramLabel integerScaleFactorY
     * @paramLabel alignCorners
     */
    constructor(source: MetalPerformanceShaders.MPSNNImageNode, integerScaleFactorX: Swift.Int, integerScaleFactorY: Swift.Int, alignCorners: Swift.Bool);
    scaleFactorX: Swift.Double
    scaleFactorY: Swift.Double
    alignCorners: Swift.Bool
}