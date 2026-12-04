import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Metal from 'Metal';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';
import * as Swift from 'Swift';

/**
 * A dilated max pooling filter.
 */
export class MPSCNNDilatedPoolingMax extends MetalPerformanceShaders.MPSCNNPooling{
    dilationRateX: Swift.Int
    dilationRateY: Swift.Int
    /**
     * Initializes a dilated max pooling filter.
     * @paramLabel device
     * @paramLabel kernelWidth
     * @paramLabel kernelHeight
     * @paramLabel dilationRateX
     * @paramLabel dilationRateY
     * @paramLabel strideInPixelsX
     * @paramLabel strideInPixelsY
     */
    constructor(device: Metal.MTLDevice, kernelWidth: Swift.Int, kernelHeight: Swift.Int, dilationRateX: Swift.Int, dilationRateY: Swift.Int, strideInPixelsX: Swift.Int, strideInPixelsY: Swift.Int);
    /**
     * Initializes a dilated max pooling filter.
     * @paramLabel coder
     * @paramLabel device
     */
    constructor(coder: Foundation.NSCoder, device: Metal.MTLDevice);
    /**
     * Initializes a dilated max pooling filter.
     * @paramLabel device
     * @paramLabel kernelWidth
     * @paramLabel kernelHeight
     */
    constructor(device: Metal.MTLDevice, kernelWidth: Swift.Int, kernelHeight: Swift.Int);
    /**
     * Initializes a dilated max pooling filter.
     * @paramLabel device
     * @paramLabel kernelWidth
     * @paramLabel kernelHeight
     * @paramLabel strideInPixelsX
     * @paramLabel strideInPixelsY
     */
    constructor(device: Metal.MTLDevice, kernelWidth: Swift.Int, kernelHeight: Swift.Int, strideInPixelsX: Swift.Int, strideInPixelsY: Swift.Int);
    /**
     * Initializes a dilated max pooling filter.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * Initializes a dilated max pooling filter.
     */
    constructor();
}