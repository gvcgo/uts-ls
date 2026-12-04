import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as Metal from 'Metal';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * A filter that resizes and changes the aspect ratio of an image.
 */
export class MPSImageScale extends MetalPerformanceShaders.MPSUnaryImageKernel{
    /**
     * @paramLabel device
     */
    constructor(device: Metal.MTLDevice);
    scaleTransform: Swift.UnsafePointer<MetalPerformanceShaders.MPSScaleTransform>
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