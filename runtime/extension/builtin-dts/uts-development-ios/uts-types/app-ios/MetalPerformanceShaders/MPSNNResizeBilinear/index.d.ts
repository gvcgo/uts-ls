import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Metal from 'Metal';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';
import * as Swift from 'Swift';

/**
 * A bilinear resizing filter.
 */
export class MPSNNResizeBilinear extends MetalPerformanceShaders.MPSCNNKernel{
    resizeWidth: Swift.Int
    resizeHeight: Swift.Int
    alignCorners: Swift.Bool
    /**
     * @paramLabel device
     * @paramLabel resizeWidth
     * @paramLabel resizeHeight
     * @paramLabel alignCorners
     */
    constructor(device: Metal.MTLDevice, resizeWidth: Swift.Int, resizeHeight: Swift.Int, alignCorners: Swift.Bool);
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