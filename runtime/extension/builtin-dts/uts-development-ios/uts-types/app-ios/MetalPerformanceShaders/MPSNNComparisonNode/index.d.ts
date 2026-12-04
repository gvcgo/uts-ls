import * as ObjectiveC from 'ObjectiveC';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

export class MPSNNComparisonNode extends MetalPerformanceShaders.MPSNNBinaryArithmeticNode{
    comparisonType: MetalPerformanceShaders.MPSNNComparisonType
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