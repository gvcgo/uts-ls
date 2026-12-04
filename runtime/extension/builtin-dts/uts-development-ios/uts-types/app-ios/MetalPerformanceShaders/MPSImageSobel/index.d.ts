import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as Metal from 'Metal';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * A filter that convolves an image with the Sobel operator.
 */
export class MPSImageSobel extends MetalPerformanceShaders.MPSUnaryImageKernel{
    /**
     * Initializes a Sobel filter on a given device using a specific color transform.
     * @paramLabel device
     */
    constructor(device: Metal.MTLDevice);
    /**
     * Initializes a Sobel filter on a given device using a specific color transform.
     * @paramLabel device
     * @paramLabel linearGrayColorTransform
     */
    constructor(device: Metal.MTLDevice, linearGrayColorTransform: Swift.UnsafePointer<Swift.Float>);
    /**
     * Initializes a Sobel filter on a given device using a specific color transform.
     * @paramLabel coder
     * @paramLabel device
     */
    constructor(coder: Foundation.NSCoder, device: Metal.MTLDevice);
    /**
     * The color transform used to initialize the Sobel filter.
     */
    colorTransform: Swift.UnsafePointer<Swift.Float>
    /**
     * Initializes a Sobel filter on a given device using a specific color transform.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * Initializes a Sobel filter on a given device using a specific color transform.
     */
    constructor();
}