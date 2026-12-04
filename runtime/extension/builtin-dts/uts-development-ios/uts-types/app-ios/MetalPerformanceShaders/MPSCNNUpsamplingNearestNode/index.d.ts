import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * A representation of a nearest spatial upsampling filter.
 */
export class MPSCNNUpsamplingNearestNode extends MetalPerformanceShaders.MPSNNFilterNode{
    /**
     * @paramLabel source
     * @paramLabel integerScaleFactorX
     * @paramLabel integerScaleFactorY
     */
    constructor(source: MetalPerformanceShaders.MPSNNImageNode, integerScaleFactorX: Swift.Int, integerScaleFactorY: Swift.Int);
    scaleFactorX: Swift.Double
    scaleFactorY: Swift.Double
}