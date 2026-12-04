import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as Metal from 'Metal';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * A filter that convolves an image with a subtractive Laplacian pyramid.
 */
export class MPSImageLaplacianPyramidSubtract extends MetalPerformanceShaders.MPSImageLaplacianPyramid{
    /**
     * @paramLabel device
     */
    constructor(device: Metal.MTLDevice);
    /**
     * @paramLabel device
     * @paramLabel centerWeight
     */
    constructor(device: Metal.MTLDevice, centerWeight: Swift.Float);
    /**
     * @paramLabel device
     * @paramLabel kernelWidth
     * @paramLabel kernelHeight
     * @paramLabel weights
     */
    constructor(device: Metal.MTLDevice, kernelWidth: Swift.Int, kernelHeight: Swift.Int, weights: Swift.UnsafePointer<Swift.Float>);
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