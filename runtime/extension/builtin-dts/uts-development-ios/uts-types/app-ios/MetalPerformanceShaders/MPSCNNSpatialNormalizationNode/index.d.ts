import * as ObjectiveC from 'ObjectiveC';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';
import * as Swift from 'Swift';

/**
 * A representation of a spatial normalization kernel.
 */
export class MPSCNNSpatialNormalizationNode extends MetalPerformanceShaders.MPSCNNNormalizationNode{
    kernelWidth: Swift.Int
    kernelHeight: Swift.Int
    /**
     * @paramLabel source
     * @paramLabel kernelSize
     */
    constructor(source: MetalPerformanceShaders.MPSNNImageNode, kernelSize: Swift.Int);
    /**
     * @paramLabel source
     */
    constructor(source: MetalPerformanceShaders.MPSNNImageNode);
}