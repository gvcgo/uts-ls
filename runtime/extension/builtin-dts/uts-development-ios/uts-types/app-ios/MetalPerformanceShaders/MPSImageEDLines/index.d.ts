import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as Metal from 'Metal';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

export class MPSImageEDLines extends MetalPerformanceShaders.MPSKernel{
    /**
     * @paramLabel device
     * @paramLabel gaussianSigma
     * @paramLabel minLineLength
     * @paramLabel maxLines
     * @paramLabel detailRatio
     * @paramLabel gradientThreshold
     * @paramLabel lineErrorThreshold
     * @paramLabel mergeLocalityThreshold
     */
    constructor(device: Metal.MTLDevice, gaussianSigma: Swift.Float, minLineLength: Swift.UInt16, maxLines: Swift.Int, detailRatio: Swift.UInt16, gradientThreshold: Swift.Float, lineErrorThreshold: Swift.Float, mergeLocalityThreshold: Swift.Float);
    /**
     * @paramLabel coder
     * @paramLabel device
     */
    constructor(coder: Foundation.NSCoder, device: Metal.MTLDevice);
    /**
     * @paramLabel to
     * @paramLabel sourceTexture
     * @paramLabel destinationTexture
     * @paramLabel endpointBuffer
     * @paramLabel endpointOffset
     */
    encode(to: Metal.MTLCommandBuffer, sourceTexture: Metal.MTLTexture, destinationTexture: Metal.MTLTexture, endpointBuffer: Metal.MTLBuffer, endpointOffset: Swift.Int): void;
    clipRectSource: Metal.MTLRegion
    gaussianSigma: Swift.Float
    minLineLength: Swift.UInt16
    maxLines: Swift.Int
    detailRatio: Swift.UInt16
    gradientThreshold: Swift.Float
    lineErrorThreshold: Swift.Float
    mergeLocalityThreshold: Swift.Float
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