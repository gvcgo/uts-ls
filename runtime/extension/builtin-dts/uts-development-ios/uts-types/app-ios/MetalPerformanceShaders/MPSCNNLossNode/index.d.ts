import * as ObjectiveC from 'ObjectiveC';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * A representation of a loss kernel.
 */
export class MPSCNNLossNode extends MetalPerformanceShaders.MPSNNFilterNode{
    /**
     * @paramLabel source
     * @paramLabel lossDescriptor
     */
    constructor(source: MetalPerformanceShaders.MPSNNImageNode, lossDescriptor: MetalPerformanceShaders.MPSCNNLossDescriptor);
    inputLabels: MetalPerformanceShaders.MPSNNLabelsNode
}