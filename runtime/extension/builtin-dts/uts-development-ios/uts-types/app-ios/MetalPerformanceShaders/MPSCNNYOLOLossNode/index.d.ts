import * as ObjectiveC from 'ObjectiveC';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * A representation of a YOLO loss kernel.
 */
export class MPSCNNYOLOLossNode extends MetalPerformanceShaders.MPSNNFilterNode{
    /**
     * @paramLabel source
     * @paramLabel lossDescriptor
     */
    constructor(source: MetalPerformanceShaders.MPSNNImageNode, lossDescriptor: MetalPerformanceShaders.MPSCNNYOLOLossDescriptor);
    inputLabels: MetalPerformanceShaders.MPSNNLabelsNode
}