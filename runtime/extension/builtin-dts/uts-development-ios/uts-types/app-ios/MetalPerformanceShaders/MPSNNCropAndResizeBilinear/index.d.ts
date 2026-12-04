import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Metal from 'Metal';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';
import * as Swift from 'Swift';

/**
 * A cropping and bilinear resizing filter.
 */
export class MPSNNCropAndResizeBilinear extends MetalPerformanceShaders.MPSCNNKernel{
    resizeWidth: Swift.Int
    resizeHeight: Swift.Int
    numberOfRegions: Swift.Int
    regions: Swift.UnsafePointer<MetalPerformanceShaders.MPSRegion>
    /**
     * @paramLabel device
     * @paramLabel resizeWidth
     * @paramLabel resizeHeight
     * @paramLabel numberOfRegions
     * @paramLabel regions
     */
    constructor(device: Metal.MTLDevice, resizeWidth: Swift.Int, resizeHeight: Swift.Int, numberOfRegions: Swift.Int, regions: Swift.UnsafePointer<MetalPerformanceShaders.MPSRegion>);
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