import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as CoreGraphics from 'CoreGraphics';
import * as Swift from 'Swift';
import * as Metal from 'Metal';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * A filter that performs a conversion of color space, alpha, or pixel format.
 */
export class MPSImageConversion extends MetalPerformanceShaders.MPSUnaryImageKernel{
    /**
     * Premultiplication description for the source texture.
     */
    sourceAlpha: MetalPerformanceShaders.MPSAlphaType
    /**
     * Premultiplication description for the destination texture.
     */
    destinationAlpha: MetalPerformanceShaders.MPSAlphaType
    /**
     * Initializes a filter that can convert texture color space, alpha, and pixel format.
     * @paramLabel device
     * @paramLabel srcAlpha
     * @paramLabel destAlpha
     * @paramLabel backgroundColor
     * @paramLabel conversionInfo
     */
    constructor(device: Metal.MTLDevice, srcAlpha: MetalPerformanceShaders.MPSAlphaType, destAlpha: MetalPerformanceShaders.MPSAlphaType, backgroundColor: Swift.UnsafeMutablePointer<CoreGraphics.CGFloat>, conversionInfo: CoreGraphics.CGColorConversionInfo);
    /**
     * Initializes a filter that can convert texture color space, alpha, and pixel format.
     * @paramLabel device
     */
    constructor(device: Metal.MTLDevice);
    /**
     * Initializes a filter that can convert texture color space, alpha, and pixel format.
     * @paramLabel coder
     * @paramLabel device
     */
    constructor(coder: Foundation.NSCoder, device: Metal.MTLDevice);
    /**
     * Initializes a filter that can convert texture color space, alpha, and pixel format.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * Initializes a filter that can convert texture color space, alpha, and pixel format.
     */
    constructor();
}