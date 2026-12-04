import * as ObjectiveC from 'ObjectiveC';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

export class MPSNNReductionSpatialMeanNode extends MetalPerformanceShaders.MPSNNUnaryReductionNode{
    /**
     * @paramLabel source
     */
    constructor(source: MetalPerformanceShaders.MPSNNImageNode);
}