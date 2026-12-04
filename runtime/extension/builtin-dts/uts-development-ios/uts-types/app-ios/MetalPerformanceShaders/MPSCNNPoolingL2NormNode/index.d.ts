import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * A representation of a L2-norm pooling filter.
 */
export class MPSCNNPoolingL2NormNode extends MetalPerformanceShaders.MPSCNNPoolingNode{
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