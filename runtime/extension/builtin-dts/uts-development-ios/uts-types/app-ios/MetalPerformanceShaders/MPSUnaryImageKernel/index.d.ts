import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as Metal from 'Metal';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * A kernel that consumes one texture and produces one texture.
 */
export class MPSUnaryImageKernel extends MetalPerformanceShaders.MPSKernel{
    /**
     * The position of the destination clip rectangle origin relative to the source buffer.
     */
    offset: MetalPerformanceShaders.MPSOffset
    /**
     * An optional clip rectangle to use when writing data. Only the pixels in the rectangle will be overwritten.
     */
    clipRect: Metal.MTLRegion
    /**
     * The edge mode to use when texture reads stray off the edge of an image.
     */
    edgeMode: MetalPerformanceShaders.MPSImageEdgeMode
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
     * Encodes a kernel into a command buffer, out of place.
     * @paramLabel commandBuffer
     * @paramLabel inPlaceTexture
     * @paramLabel fallbackCopyAllocator
     */
    encode(commandBuffer: Metal.MTLCommandBuffer, inPlaceTexture: Swift.UnsafeMutablePointer<Metal.MTLTexture>, fallbackCopyAllocator: (param0: [MetalPerformanceShaders.MPSKernel, Metal.MTLCommandBuffer, Metal.MTLTexture])=> Metal.MTLTexture): Swift.Bool;
    /**
     * Encodes a kernel into a command buffer, out of place.
     * @paramLabel commandBuffer
     * @paramLabel sourceTexture
     * @paramLabel destinationTexture
     */
    encode(commandBuffer: Metal.MTLCommandBuffer, sourceTexture: Metal.MTLTexture, destinationTexture: Metal.MTLTexture): void;
    /**
     * Encodes a kernel into a command buffer, out of place.
     * @paramLabel commandBuffer
     * @paramLabel sourceImage
     * @paramLabel destinationImage
     */
    encode(commandBuffer: Metal.MTLCommandBuffer, sourceImage: MetalPerformanceShaders.MPSImage, destinationImage: MetalPerformanceShaders.MPSImage): void;
    /**
     * Determines the region of the source texture that will be read for an encode operation.
     * @paramLabel destinationSize
     */
    sourceRegion(destinationSize: Metal.MTLSize): MetalPerformanceShaders.MPSRegion;
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    constructor();
}