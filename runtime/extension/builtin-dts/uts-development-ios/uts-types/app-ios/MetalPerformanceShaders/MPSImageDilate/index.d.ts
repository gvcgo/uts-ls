import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Metal from 'Metal';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';
import * as Swift from 'Swift';

/**
 * A filter that finds the maximum pixel value in a rectangular region centered around each pixel in the source image. 
 */
export class MPSImageDilate extends MetalPerformanceShaders.MPSUnaryImageKernel{
    /**
     * The height of the filter window. which must be an odd number.
     */
    kernelHeight: Swift.Int
    /**
     * The width of the filter window which must be an odd number.
     */
    kernelWidth: Swift.Int
    /**
     * Initializes the kernel with a specified width, height, and weight values.
     * @paramLabel device
     * @paramLabel kernelWidth
     * @paramLabel kernelHeight
     * @paramLabel values
     */
    constructor(device: Metal.MTLDevice, kernelWidth: Swift.Int, kernelHeight: Swift.Int, values: Swift.UnsafePointer<Swift.Float>);
    /**
     * Initializes the kernel with a specified width, height, and weight values.
     * @paramLabel coder
     * @paramLabel device
     */
    constructor(coder: Foundation.NSCoder, device: Metal.MTLDevice);
    /**
     * Initializes the kernel with a specified width, height, and weight values.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * Initializes the kernel with a specified width, height, and weight values.
     */
    constructor();
}