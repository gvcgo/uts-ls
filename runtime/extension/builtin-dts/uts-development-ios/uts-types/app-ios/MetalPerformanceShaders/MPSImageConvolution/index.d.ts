import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Metal from 'Metal';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';
import * as Swift from 'Swift';

/**
 * A filter that convolves an image with a given kernel of odd width and height.
 */
export class MPSImageConvolution extends MetalPerformanceShaders.MPSUnaryImageKernel{
    /**
     * The height of the filter window. Must be an odd number.
     */
    kernelHeight: Swift.Int
    /**
     * The width of the filter window. Must be an odd number.
     */
    kernelWidth: Swift.Int
    /**
     * The value added to a convolved pixel before it is converted back to its intended storage format.
     */
    bias: Swift.Float
    /**
     * Initializes a convolution filter.
     * @paramLabel device
     * @paramLabel kernelWidth
     * @paramLabel kernelHeight
     * @paramLabel weights
     */
    constructor(device: Metal.MTLDevice, kernelWidth: Swift.Int, kernelHeight: Swift.Int, weights: Swift.UnsafePointer<Swift.Float>);
    /**
     * Initializes a convolution filter.
     * @paramLabel coder
     * @paramLabel device
     */
    constructor(coder: Foundation.NSCoder, device: Metal.MTLDevice);
    /**
     * Initializes a convolution filter.
     * @paramLabel device
     */
    constructor(device: Metal.MTLDevice);
    /**
     * Initializes a convolution filter.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * Initializes a convolution filter.
     */
    constructor();
}