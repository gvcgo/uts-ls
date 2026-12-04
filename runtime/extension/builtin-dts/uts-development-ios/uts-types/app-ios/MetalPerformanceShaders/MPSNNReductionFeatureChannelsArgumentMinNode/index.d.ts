import * as ObjectiveC from 'ObjectiveC';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

export class MPSNNReductionFeatureChannelsArgumentMinNode extends MetalPerformanceShaders.MPSNNUnaryReductionNode{
    /**
     * @paramLabel source
     */
    constructor(source: MetalPerformanceShaders.MPSNNImageNode);
}