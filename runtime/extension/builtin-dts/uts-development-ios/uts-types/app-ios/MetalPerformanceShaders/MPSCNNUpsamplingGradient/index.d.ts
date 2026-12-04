import * as ObjectiveC from 'ObjectiveC';
import * as Metal from 'Metal';
import * as Foundation from 'Foundation';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';
import * as Swift from 'Swift';

/**
 * A gradient filter that upsamples an existing Metal Performance Shaders image.
 */
export class MPSCNNUpsamplingGradient extends MetalPerformanceShaders.MPSCNNGradientKernel{
    scaleFactorX: Swift.Double
    scaleFactorY: Swift.Double
    /**
     * @paramLabel coder
     * @paramLabel device
     */
    constructor(coder: Foundation.NSCoder, device: Metal.MTLDevice);
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    constructor();
}