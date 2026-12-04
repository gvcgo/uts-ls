import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';
import * as Metal from 'Metal';
import * as Swift from 'Swift';

/**
 * A gradient dropout filter.
 */
export class MPSCNNDropoutGradient extends MetalPerformanceShaders.MPSCNNGradientKernel{
    keepProbability: Swift.Float
    seed: Swift.Int
    maskStrideInPixels: Metal.MTLSize
    /**
     * @paramLabel coder
     * @paramLabel device
     */
    constructor(coder: Foundation.NSCoder, device: Metal.MTLDevice);
    /**
     * @paramLabel device
     * @paramLabel keepProbability
     * @paramLabel seed
     * @paramLabel maskStrideInPixels
     */
    constructor(device: Metal.MTLDevice, keepProbability: Swift.Float, seed: Swift.Int, maskStrideInPixels: Metal.MTLSize);
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    constructor();
}