import * as ObjectiveC from 'ObjectiveC';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';
import * as Swift from 'Swift';

/**
 * A representation of a local-contrast normalization kernel.
 */
export class MPSCNNLocalContrastNormalizationNode extends MetalPerformanceShaders.MPSCNNNormalizationNode{
    pm: Swift.Float
    ps: Swift.Float
    p0: Swift.Float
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