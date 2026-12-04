import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Metal from 'Metal';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';
import * as Swift from 'Swift';

/**
 * A gradient spatial normalization kernel.
 */
export class MPSCNNSpatialNormalizationGradient extends MetalPerformanceShaders.MPSCNNGradientKernel{
    alpha: Swift.Float
    beta: Swift.Float
    delta: Swift.Float
    /**
     * @paramLabel device
     * @paramLabel kernelWidth
     * @paramLabel kernelHeight
     */
    constructor(device: Metal.MTLDevice, kernelWidth: Swift.Int, kernelHeight: Swift.Int);
    /**
     * @paramLabel coder
     * @paramLabel device
     */
    constructor(coder: Foundation.NSCoder, device: Metal.MTLDevice);
    /**
     * @paramLabel device
     */
    constructor(device: Metal.MTLDevice);
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    constructor();
}