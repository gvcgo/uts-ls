import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Metal from 'Metal';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';
import * as Swift from 'Swift';

/**
 * A normalization kernel applied across feature channels.
 */
export class MPSCNNCrossChannelNormalization extends MetalPerformanceShaders.MPSCNNKernel{
    /**
     * The "alpha" variable of the kernel function.
     */
    alpha: Swift.Float
    /**
     * The "beta" variable of the kernel function.
     */
    beta: Swift.Float
    /**
     * The "delta" variable of the kernel function.
     */
    delta: Swift.Float
    /**
     * The size of the square kernel window.
     */
    kernelSize: Swift.Int
    /**
     * Initializes a normalization kernel in a channel.
     * @paramLabel device
     * @paramLabel kernelSize
     */
    constructor(device: Metal.MTLDevice, kernelSize: Swift.Int);
    /**
     * Initializes a normalization kernel in a channel.
     * @paramLabel coder
     * @paramLabel device
     */
    constructor(coder: Foundation.NSCoder, device: Metal.MTLDevice);
    /**
     * Initializes a normalization kernel in a channel.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * Initializes a normalization kernel in a channel.
     */
    constructor();
}