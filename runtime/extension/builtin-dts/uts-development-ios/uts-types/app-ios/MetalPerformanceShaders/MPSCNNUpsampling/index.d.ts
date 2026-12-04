import * as ObjectiveC from 'ObjectiveC';
import * as Metal from 'Metal';
import * as Foundation from 'Foundation';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';
import * as Swift from 'Swift';

/**
 * A filter that resamples an existing MPS image.
 */
export class MPSCNNUpsampling extends MetalPerformanceShaders.MPSCNNKernel{
    scaleFactorX: Swift.Double
    scaleFactorY: Swift.Double
    alignCorners: Swift.Bool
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