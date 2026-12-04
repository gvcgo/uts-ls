import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Metal from 'Metal';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';
import * as Swift from 'Swift';

/**
 * An optimized Laplacian filter, provided for ease of use.
 */
export class MPSImageLaplacian extends MetalPerformanceShaders.MPSUnaryImageKernel{
    /**
     * The value added to a convolved pixel before it is converted back to its intended storage format.
     */
    bias: Swift.Float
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