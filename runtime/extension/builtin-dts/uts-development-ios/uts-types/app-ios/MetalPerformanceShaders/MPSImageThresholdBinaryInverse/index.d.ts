import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as Metal from 'Metal';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * A filter that returns 0 for each pixel with a value greater than a specified threshold or a specified value otherwise. 
 */
export class MPSImageThresholdBinaryInverse extends MetalPerformanceShaders.MPSUnaryImageKernel{
    /**
     * Initializes the kernel.
     * @paramLabel device
     * @paramLabel thresholdValue
     * @paramLabel maximumValue
     * @paramLabel linearGrayColorTransform
     */
    constructor(device: Metal.MTLDevice, thresholdValue: Swift.Float, maximumValue: Swift.Float, linearGrayColorTransform: Swift.UnsafePointer<Swift.Float>);
    /**
     * Initializes the kernel.
     * @paramLabel coder
     * @paramLabel device
     */
    constructor(coder: Foundation.NSCoder, device: Metal.MTLDevice);
    /**
     * The threshold value used to initialize the threshold filter.
     */
    thresholdValue: Swift.Float
    /**
     * The maximum value used to initialize the threshold filter.
     */
    maximumValue: Swift.Float
    /**
     * The color transform used to initialize the threshold filter.
     */
    transform: Swift.UnsafePointer<Swift.Float>
    /**
     * Initializes the kernel.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * Initializes the kernel.
     */
    constructor();
}