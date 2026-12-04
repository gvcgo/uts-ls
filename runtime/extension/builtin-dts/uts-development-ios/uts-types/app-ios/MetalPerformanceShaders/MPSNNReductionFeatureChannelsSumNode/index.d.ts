import * as ObjectiveC from 'ObjectiveC';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';
import * as Swift from 'Swift';

export class MPSNNReductionFeatureChannelsSumNode extends MetalPerformanceShaders.MPSNNUnaryReductionNode{
    weight: Swift.Float
    /**
     * @paramLabel source
     */
    constructor(source: MetalPerformanceShaders.MPSNNImageNode);
}