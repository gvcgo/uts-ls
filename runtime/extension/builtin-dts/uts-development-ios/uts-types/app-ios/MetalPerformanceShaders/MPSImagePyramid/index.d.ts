import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as Metal from 'Metal';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * A base class for creating different kinds of pyramid images.
 */
export class MPSImagePyramid extends MetalPerformanceShaders.MPSUnaryImageKernel{
    /**
     * Initialize a downwards n-tap image pyramid with a custom filter kernel and device.
     * @paramLabel device
     */
    constructor(device: Metal.MTLDevice);
    /**
     * Initialize a downwards n-tap image pyramid with a custom filter kernel and device.
     * @paramLabel device
     * @paramLabel centerWeight
     */
    constructor(device: Metal.MTLDevice, centerWeight: Swift.Float);
    /**
     * Initialize a downwards n-tap image pyramid with a custom filter kernel and device.
     * @paramLabel device
     * @paramLabel kernelWidth
     * @paramLabel kernelHeight
     * @paramLabel weights
     */
    constructor(device: Metal.MTLDevice, kernelWidth: Swift.Int, kernelHeight: Swift.Int, weights: Swift.UnsafePointer<Swift.Float>);
    /**
     * The height of the filter window. Must be an odd number.
     */
    kernelHeight: Swift.Int
    /**
     * The width of the filter window. Must be an odd number.
     */
    kernelWidth: Swift.Int
    /**
     * Initialize a downwards n-tap image pyramid with a custom filter kernel and device.
     * @paramLabel coder
     * @paramLabel device
     */
    constructor(coder: Foundation.NSCoder, device: Metal.MTLDevice);
    /**
     * Initialize a downwards n-tap image pyramid with a custom filter kernel and device.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * Initialize a downwards n-tap image pyramid with a custom filter kernel and device.
     */
    constructor();
}