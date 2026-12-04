import * as ObjectiveC from 'ObjectiveC';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * A representation of a logarithmic softmax filter kernel.
 */
export class MPSCNNLogSoftMaxNode extends MetalPerformanceShaders.MPSNNFilterNode{
    /**
     * @paramLabel source
     */
    constructor(source: MetalPerformanceShaders.MPSNNImageNode);
}