import * as ObjectiveC from 'ObjectiveC';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * A representation of an subtraction operator.
 */
export class MPSNNSubtractionNode extends MetalPerformanceShaders.MPSNNBinaryArithmeticNode{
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