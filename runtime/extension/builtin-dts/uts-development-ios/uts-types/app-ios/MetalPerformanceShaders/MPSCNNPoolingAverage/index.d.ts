import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Metal from 'Metal';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';
import * as Swift from 'Swift';

/**
 * An average pooling filter.
 */
export class MPSCNNPoolingAverage extends MetalPerformanceShaders.MPSCNNPooling{
    zeroPadSizeX: Swift.Int
    zeroPadSizeY: Swift.Int
    /**
     * Initializes an average pooling filter.
     * @paramLabel device
     * @paramLabel kernelWidth
     * @paramLabel kernelHeight
     * @paramLabel strideInPixelsX
     * @paramLabel strideInPixelsY
     */
    constructor(device: Metal.MTLDevice, kernelWidth: Swift.Int, kernelHeight: Swift.Int, strideInPixelsX: Swift.Int, strideInPixelsY: Swift.Int);
    /**
     * Initializes an average pooling filter.
     * @paramLabel coder
     * @paramLabel device
     */
    constructor(coder: Foundation.NSCoder, device: Metal.MTLDevice);
    /**
     * Initializes an average pooling filter.
     * @paramLabel device
     * @paramLabel kernelWidth
     * @paramLabel kernelHeight
     */
    constructor(device: Metal.MTLDevice, kernelWidth: Swift.Int, kernelHeight: Swift.Int);
    /**
     * Initializes an average pooling filter.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * Initializes an average pooling filter.
     */
    constructor();
}