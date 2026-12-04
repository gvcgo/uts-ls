import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';
import * as Swift from 'Swift';
import * as Metal from 'Metal';

/**
 * A filter that computes the histogram of an image.
 */
export class MPSImageHistogram extends MetalPerformanceShaders.MPSKernel{
    /**
     * The source rectangle to use when reading data.
     */
    clipRectSource: Metal.MTLRegion
    /**
     * Determines whether to zero-initialize the histogram results.
     */
    zeroHistogram: Swift.Bool
    minPixelThresholdValue: Swift.SIMD4<Swift.Float>
    /**
     * A structure describing the histogram content.
     */
    histogramInfo: MetalPerformanceShaders.MPSImageHistogramInfo
    /**
     * Initializes a histogram with specific information.
     * @paramLabel device
     * @paramLabel histogramInfo
     */
    constructor(device: Metal.MTLDevice, histogramInfo: Swift.UnsafePointer<MetalPerformanceShaders.MPSImageHistogramInfo>);
    /**
     * Initializes a histogram with specific information.
     * @paramLabel coder
     * @paramLabel device
     */
    constructor(coder: Foundation.NSCoder, device: Metal.MTLDevice);
    /**
     * Encodes the filter to a command buffer using a compute command encoder.
     * @paramLabel to
     * @paramLabel sourceTexture
     * @paramLabel histogram
     * @paramLabel histogramOffset
     */
    encode(to: Metal.MTLCommandBuffer, sourceTexture: Metal.MTLTexture, histogram: Metal.MTLBuffer, histogramOffset: Swift.Int): void;
    /**
     * The amount of space the histogram will take up in the output buffer.
     * @paramLabel forSourceFormat
     */
    histogramSize(forSourceFormat: Metal.MTLPixelFormat): Swift.Int;
    /**
     * Initializes a histogram with specific information.
     * @paramLabel device
     */
    constructor(device: Metal.MTLDevice);
    /**
     * Initializes a histogram with specific information.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * Initializes a histogram with specific information.
     */
    constructor();
}