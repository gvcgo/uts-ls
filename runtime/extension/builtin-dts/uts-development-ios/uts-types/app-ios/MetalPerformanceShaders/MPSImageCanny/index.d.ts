import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as Metal from 'Metal';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

export class MPSImageCanny extends MetalPerformanceShaders.MPSUnaryImageKernel{
    /**
     * @paramLabel device
     */
    constructor(device: Metal.MTLDevice);
    /**
     * @paramLabel device
     * @paramLabel linearToGrayScaleTransform
     * @paramLabel sigma
     */
    constructor(device: Metal.MTLDevice, linearToGrayScaleTransform: Swift.UnsafePointer<Swift.Float>, sigma: Swift.Float);
    /**
     * @paramLabel coder
     * @paramLabel device
     */
    constructor(coder: Foundation.NSCoder, device: Metal.MTLDevice);
    colorTransform: Swift.UnsafePointer<Swift.Float>
    sigma: Swift.Float
    highThreshold: Swift.Float
    lowThreshold: Swift.Float
    useFastMode: Swift.Bool
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    constructor();
}