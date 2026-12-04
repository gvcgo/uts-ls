import * as ObjectiveC from 'ObjectiveC';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

export class MPSNNReductionFeatureChannelsArgumentMaxNode extends MetalPerformanceShaders.MPSNNUnaryReductionNode{
    /**
     * @paramLabel source
     */
    constructor(source: MetalPerformanceShaders.MPSNNImageNode);
}