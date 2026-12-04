import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as Metal from 'Metal';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * A filter that convolves an image with a Gaussian blur of a given sigma in both the x and y directions.
 */
export class MPSImageGaussianBlur extends MetalPerformanceShaders.MPSUnaryImageKernel{
    /**
     * Initializes a Gaussian blur filter.
     * @paramLabel device
     * @paramLabel sigma
     */
    constructor(device: Metal.MTLDevice, sigma: Swift.Float);
    /**
     * Initializes a Gaussian blur filter.
     * @paramLabel coder
     * @paramLabel device
     */
    constructor(coder: Foundation.NSCoder, device: Metal.MTLDevice);
    /**
     * The sigma value with which the filter was created.
     */
    sigma: Swift.Float
    /**
     * Initializes a Gaussian blur filter.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * Initializes a Gaussian blur filter.
     */
    constructor();
}