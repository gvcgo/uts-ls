import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

export class MPSNNReshapeNode extends MetalPerformanceShaders.MPSNNFilterNode{
    /**
     * @paramLabel source
     * @paramLabel resultWidth
     * @paramLabel resultHeight
     * @paramLabel resultFeatureChannels
     */
    constructor(source: MetalPerformanceShaders.MPSNNImageNode, resultWidth: Swift.Int, resultHeight: Swift.Int, resultFeatureChannels: Swift.Int);
}