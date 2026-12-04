import * as ObjectiveC from 'ObjectiveC';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * A representation of an addition operator.
 */
export class MPSNNAdditionNode extends MetalPerformanceShaders.MPSNNBinaryArithmeticNode{
    /**
     * @paramLabel sources
     */
    constructor(sources: MetalPerformanceShaders.MPSNNImageNode[]);
    /**
     * @paramLabel leftSource
     * @paramLabel rightSource
     */
    constructor(leftSource: MetalPerformanceShaders.MPSNNImageNode, rightSource: MetalPerformanceShaders.MPSNNImageNode);
}