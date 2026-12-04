import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as Metal from 'Metal';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * A bilinear spatial upsampling filter.
 */
export class MPSCNNUpsamplingBilinear extends MetalPerformanceShaders.MPSCNNUpsampling{
    /**
     * Initializes a bilinear spatial upsampling filter.
     * @paramLabel device
     * @paramLabel integerScaleFactorX
     * @paramLabel integerScaleFactorY
     */
    constructor(device: Metal.MTLDevice, integerScaleFactorX: Swift.Int, integerScaleFactorY: Swift.Int);
    /**
     * Initializes a bilinear spatial upsampling filter.
     * @paramLabel device
     * @paramLabel integerScaleFactorX
     * @paramLabel integerScaleFactorY
     * @paramLabel alignCorners
     */
    constructor(device: Metal.MTLDevice, integerScaleFactorX: Swift.Int, integerScaleFactorY: Swift.Int, alignCorners: Swift.Bool);
    /**
     * Initializes a bilinear spatial upsampling filter.
     * @paramLabel coder
     * @paramLabel device
     */
    constructor(coder: Foundation.NSCoder, device: Metal.MTLDevice);
    /**
     * Initializes a bilinear spatial upsampling filter.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * Initializes a bilinear spatial upsampling filter.
     */
    constructor();
}