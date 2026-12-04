import * as ObjectiveC from 'ObjectiveC';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';
import * as Swift from 'Swift';

export class MPSNNPadNode extends MetalPerformanceShaders.MPSNNFilterNode{
    fillValue: Swift.Float
    /**
     * @paramLabel source
     * @paramLabel paddingSizeBefore
     * @paramLabel paddingSizeAfter
     * @paramLabel edgeMode
     */
    constructor(source: MetalPerformanceShaders.MPSNNImageNode, paddingSizeBefore: MetalPerformanceShaders.MPSImageCoordinate, paddingSizeAfter: MetalPerformanceShaders.MPSImageCoordinate, edgeMode: MetalPerformanceShaders.MPSImageEdgeMode);
}