import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Metal from 'Metal';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';
import * as Swift from 'Swift';

/**
 * A spatial normalization kernel.
 */
export class MPSCNNSpatialNormalization extends MetalPerformanceShaders.MPSCNNKernel{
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
     * Initializes a spatial normalization kernel.
     * @paramLabel device
     * @paramLabel kernelWidth
     * @paramLabel kernelHeight
     */
    constructor(device: Metal.MTLDevice, kernelWidth: Swift.Int, kernelHeight: Swift.Int);
    /**
     * Initializes a spatial normalization kernel.
     * @paramLabel coder
     * @paramLabel device
     */
    constructor(coder: Foundation.NSCoder, device: Metal.MTLDevice);
    /**
     * Initializes a spatial normalization kernel.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * Initializes a spatial normalization kernel.
     */
    constructor();
}