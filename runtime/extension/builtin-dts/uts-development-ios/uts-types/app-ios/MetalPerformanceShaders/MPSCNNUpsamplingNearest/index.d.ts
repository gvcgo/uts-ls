import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as Metal from 'Metal';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * A nearest spatial upsampling filter.
 */
export class MPSCNNUpsamplingNearest extends MetalPerformanceShaders.MPSCNNUpsampling{
    /**
     * Initializes a nearest spatial upsampling filter.
     * @paramLabel device
     * @paramLabel integerScaleFactorX
     * @paramLabel integerScaleFactorY
     */
    constructor(device: Metal.MTLDevice, integerScaleFactorX: Swift.Int, integerScaleFactorY: Swift.Int);
    /**
     * Initializes a nearest spatial upsampling filter.
     * @paramLabel coder
     * @paramLabel device
     */
    constructor(coder: Foundation.NSCoder, device: Metal.MTLDevice);
    /**
     * Initializes a nearest spatial upsampling filter.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * Initializes a nearest spatial upsampling filter.
     */
    constructor();
}