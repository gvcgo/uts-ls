import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';
import * as Swift from 'Swift';
import * as Metal from 'Metal';

/**
 * A filter that computes the normalized histogram of an image.
 */
export class MPSImageNormalizedHistogram extends MetalPerformanceShaders.MPSKernel{
    clipRectSource: Metal.MTLRegion
    zeroHistogram: Swift.Bool
    histogramInfo: MetalPerformanceShaders.MPSImageHistogramInfo
    /**
     * @paramLabel device
     * @paramLabel histogramInfo
     */
    constructor(device: Metal.MTLDevice, histogramInfo: Swift.UnsafePointer<MetalPerformanceShaders.MPSImageHistogramInfo>);
    /**
     * @paramLabel coder
     * @paramLabel device
     */
    constructor(coder: Foundation.NSCoder, device: Metal.MTLDevice);
    /**
     * @paramLabel to
     * @paramLabel sourceTexture
     * @paramLabel minmaxTexture
     * @paramLabel histogram
     * @paramLabel histogramOffset
     */
    encode(to: Metal.MTLCommandBuffer, sourceTexture: Metal.MTLTexture, minmaxTexture: Metal.MTLTexture, histogram: Metal.MTLBuffer, histogramOffset: Swift.Int): void;
    /**
     * @paramLabel forSourceFormat
     */
    histogramSize(forSourceFormat: Metal.MTLPixelFormat): Swift.Int;
    /**
     * @paramLabel device
     */
    constructor(device: Metal.MTLDevice);
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    constructor();
}