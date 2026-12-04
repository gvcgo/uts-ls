import * as ObjectiveC from 'ObjectiveC';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * A representation of a multiplication operator.
 */
export class MPSNNMultiplicationNode extends MetalPerformanceShaders.MPSNNBinaryArithmeticNode{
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