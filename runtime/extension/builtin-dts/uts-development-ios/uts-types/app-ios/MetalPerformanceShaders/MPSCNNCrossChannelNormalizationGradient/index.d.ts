import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Metal from 'Metal';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';
import * as Swift from 'Swift';

/**
 * A gradient normalization kernel applied across feature channels.
 */
export class MPSCNNCrossChannelNormalizationGradient extends MetalPerformanceShaders.MPSCNNGradientKernel{
    alpha: Swift.Float
    beta: Swift.Float
    delta: Swift.Float
    kernelSize: Swift.Int
    /**
     * @paramLabel device
     * @paramLabel kernelSize
     */
    constructor(device: Metal.MTLDevice, kernelSize: Swift.Int);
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