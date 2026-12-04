import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as Metal from 'Metal';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * A gradient bilinear spatial upsampling filter.
 */
export class MPSCNNUpsamplingBilinearGradient extends MetalPerformanceShaders.MPSCNNUpsamplingGradient{
    /**
     * @paramLabel device
     * @paramLabel integerScaleFactorX
     * @paramLabel integerScaleFactorY
     */
    constructor(device: Metal.MTLDevice, integerScaleFactorX: Swift.Int, integerScaleFactorY: Swift.Int);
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