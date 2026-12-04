import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Metal from 'Metal';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';
import * as Swift from 'Swift';

/**
 * A local-contrast normalization kernel.
 */
export class MPSCNNLocalContrastNormalization extends MetalPerformanceShaders.MPSCNNKernel{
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
     * The "p0" variable of the kernel function.
     */
    p0: Swift.Float
    /**
     * The "pm" variable of the kernel function.
     */
    pm: Swift.Float
    /**
     * The "ps" variable of the kernel function.
     */
    ps: Swift.Float
    /**
     * Initializes a local contrast normalization kernel.
     * @paramLabel device
     * @paramLabel kernelWidth
     * @paramLabel kernelHeight
     */
    constructor(device: Metal.MTLDevice, kernelWidth: Swift.Int, kernelHeight: Swift.Int);
    /**
     * Initializes a local contrast normalization kernel.
     * @paramLabel coder
     * @paramLabel device
     */
    constructor(coder: Foundation.NSCoder, device: Metal.MTLDevice);
    /**
     * Initializes a local contrast normalization kernel.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * Initializes a local contrast normalization kernel.
     */
    constructor();
}