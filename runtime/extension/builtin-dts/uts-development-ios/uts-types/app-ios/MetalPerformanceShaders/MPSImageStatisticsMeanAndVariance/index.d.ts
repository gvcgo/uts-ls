import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';
import * as Metal from 'Metal';

/**
 * A kernel that computes the mean and variance for a given region of an image.
 */
export class MPSImageStatisticsMeanAndVariance extends MetalPerformanceShaders.MPSUnaryImageKernel{
    clipRectSource: Metal.MTLRegion
    /**
     * @paramLabel device
     */
    constructor(device: Metal.MTLDevice);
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