import * as ObjectiveC from 'ObjectiveC';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';
import * as Swift from 'Swift';

/**
 * A representation of a MPS CNN pooling kernel.
 */
export class MPSCNNPoolingNode extends MetalPerformanceShaders.MPSNNFilterNode{
    kernelWidth: Swift.Int
    kernelHeight: Swift.Int
    strideInPixelsX: Swift.Int
    strideInPixelsY: Swift.Int
    /**
     * @paramLabel source
     * @paramLabel kernelWidth
     * @paramLabel kernelHeight
     * @paramLabel strideInPixelsX
     * @paramLabel strideInPixelsY
     */
    constructor(source: MetalPerformanceShaders.MPSNNImageNode, kernelWidth: Swift.Int, kernelHeight: Swift.Int, strideInPixelsX: Swift.Int, strideInPixelsY: Swift.Int);
    /**
     * @paramLabel source
     * @paramLabel filterSize
     * @paramLabel stride
     */
    constructor(source: MetalPerformanceShaders.MPSNNImageNode, filterSize: Swift.Int, stride: Swift.Int);
    /**
     * @paramLabel source
     * @paramLabel filterSize
     */
    constructor(source: MetalPerformanceShaders.MPSNNImageNode, filterSize: Swift.Int);
}