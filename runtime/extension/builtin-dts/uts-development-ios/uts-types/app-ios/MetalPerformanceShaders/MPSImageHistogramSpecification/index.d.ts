import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as Metal from 'Metal';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * A filter that performs a histogram specification operation on an image. 
 */
export class MPSImageHistogramSpecification extends MetalPerformanceShaders.MPSUnaryImageKernel{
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
     * Encodes the transform function to a command buffer using a compute command encoder. The transform function computes the equalization lookup table.
     * @paramLabel to
     * @paramLabel sourceTexture
     * @paramLabel sourceHistogram
     * @paramLabel sourceHistogramOffset
     * @paramLabel desiredHistogram
     * @paramLabel desiredHistogramOffset
     */
    encodeTransform(to: Metal.MTLCommandBuffer, sourceTexture: Metal.MTLTexture, sourceHistogram: Metal.MTLBuffer, sourceHistogramOffset: Swift.Int, desiredHistogram: Metal.MTLBuffer, desiredHistogramOffset: Swift.Int): void;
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