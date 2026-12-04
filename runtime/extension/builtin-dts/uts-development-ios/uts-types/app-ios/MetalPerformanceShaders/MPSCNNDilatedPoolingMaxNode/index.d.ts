import * as ObjectiveC from 'ObjectiveC';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';
import * as Swift from 'Swift';

/**
 * A representation of a dilated max pooling filter.
 */
export class MPSCNNDilatedPoolingMaxNode extends MetalPerformanceShaders.MPSNNFilterNode{
    dilationRateX: Swift.Int
    dilationRateY: Swift.Int
    /**
     * @paramLabel source
     * @paramLabel kernelWidth
     * @paramLabel kernelHeight
     * @paramLabel strideInPixelsX
     * @paramLabel strideInPixelsY
     * @paramLabel dilationRateX
     * @paramLabel dilationRateY
     */
    constructor(source: MetalPerformanceShaders.MPSNNImageNode, kernelWidth: Swift.Int, kernelHeight: Swift.Int, strideInPixelsX: Swift.Int, strideInPixelsY: Swift.Int, dilationRateX: Swift.Int, dilationRateY: Swift.Int);
    /**
     * @paramLabel source
     * @paramLabel filterSize
     * @paramLabel stride
     * @paramLabel dilationRate
     */
    constructor(source: MetalPerformanceShaders.MPSNNImageNode, filterSize: Swift.Int, stride: Swift.Int, dilationRate: Swift.Int);
    /**
     * @paramLabel source
     * @paramLabel filterSize
     */
    constructor(source: MetalPerformanceShaders.MPSNNImageNode, filterSize: Swift.Int);
}