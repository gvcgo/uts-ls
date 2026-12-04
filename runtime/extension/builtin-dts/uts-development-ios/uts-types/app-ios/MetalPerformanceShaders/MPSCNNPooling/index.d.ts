import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as Metal from 'Metal';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * A pooling kernel.
 */
export class MPSCNNPooling extends MetalPerformanceShaders.MPSCNNKernel{
    /**
     * Initializes a pooling filter.
     * @paramLabel device
     * @paramLabel kernelWidth
     * @paramLabel kernelHeight
     */
    constructor(device: Metal.MTLDevice, kernelWidth: Swift.Int, kernelHeight: Swift.Int);
    /**
     * Initializes a pooling filter.
     * @paramLabel device
     * @paramLabel kernelWidth
     * @paramLabel kernelHeight
     * @paramLabel strideInPixelsX
     * @paramLabel strideInPixelsY
     */
    constructor(device: Metal.MTLDevice, kernelWidth: Swift.Int, kernelHeight: Swift.Int, strideInPixelsX: Swift.Int, strideInPixelsY: Swift.Int);
    /**
     * Initializes a pooling filter.
     * @paramLabel coder
     * @paramLabel device
     */
    constructor(coder: Foundation.NSCoder, device: Metal.MTLDevice);
    /**
     * Initializes a pooling filter.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * Initializes a pooling filter.
     */
    constructor();
}