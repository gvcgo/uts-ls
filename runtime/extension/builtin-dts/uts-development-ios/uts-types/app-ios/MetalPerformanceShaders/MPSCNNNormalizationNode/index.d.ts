import * as ObjectiveC from 'ObjectiveC';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';
import * as Swift from 'Swift';

/**
 * Virtual base class for CNN normalization nodes.
 */
export class MPSCNNNormalizationNode extends MetalPerformanceShaders.MPSNNFilterNode{
    alpha: Swift.Float
    beta: Swift.Float
    delta: Swift.Float
    /**
     * @paramLabel source
     */
    constructor(source: MetalPerformanceShaders.MPSNNImageNode);
}