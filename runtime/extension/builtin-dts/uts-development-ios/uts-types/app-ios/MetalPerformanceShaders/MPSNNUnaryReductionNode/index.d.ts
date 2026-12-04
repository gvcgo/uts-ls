import * as ObjectiveC from 'ObjectiveC';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';
import * as Metal from 'Metal';

export class MPSNNUnaryReductionNode extends MetalPerformanceShaders.MPSNNFilterNode{
    clipRectSource: Metal.MTLRegion
    /**
     * @paramLabel source
     */
    constructor(source: MetalPerformanceShaders.MPSNNImageNode);
}