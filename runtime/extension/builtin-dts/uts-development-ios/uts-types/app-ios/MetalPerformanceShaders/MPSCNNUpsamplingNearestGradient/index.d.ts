import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as Metal from 'Metal';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * A gradient upsampling filter that samples the pixel nearest to the source when upsampling to the destination pixel.
 */
export class MPSCNNUpsamplingNearestGradient extends MetalPerformanceShaders.MPSCNNUpsamplingGradient{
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