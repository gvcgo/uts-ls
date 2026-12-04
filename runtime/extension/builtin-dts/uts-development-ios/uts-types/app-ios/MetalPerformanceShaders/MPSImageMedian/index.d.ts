import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Metal from 'Metal';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';
import * as Swift from 'Swift';

/**
 * A filter that applies a median filter in a square region centered around each pixel in the source image.
 */
export class MPSImageMedian extends MetalPerformanceShaders.MPSUnaryImageKernel{
    /**
     * The diameter, in pixels, of the filter window.
     */
    kernelDiameter: Swift.Int
    /**
     * Initializes a filter for a particular kernel size and device.
     * @paramLabel device
     * @paramLabel kernelDiameter
     */
    constructor(device: Metal.MTLDevice, kernelDiameter: Swift.Int);
    /**
     * Initializes a filter for a particular kernel size and device.
     * @paramLabel coder
     * @paramLabel device
     */
    constructor(coder: Foundation.NSCoder, device: Metal.MTLDevice);
    /**
     * Queries the maximum diameter, in pixels, of the filter window supported by the median filter.
     */
    static maxKernelDiameter(): Swift.Int;
    /**
     * Queries the minimum diameter, in pixels, of the filter window supported by the median filter.
     */
    static minKernelDiameter(): Swift.Int;
    /**
     * Initializes a filter for a particular kernel size and device.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * Initializes a filter for a particular kernel size and device.
     */
    constructor();
}