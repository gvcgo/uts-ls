import * as ObjectiveC from 'ObjectiveC';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * A representation of the results from one or more kernels. 
 */
export class MPSNNConcatenationNode extends MetalPerformanceShaders.MPSNNFilterNode{
    /**
     * @paramLabel sources
     */
    constructor(sources: MetalPerformanceShaders.MPSNNImageNode[]);
}