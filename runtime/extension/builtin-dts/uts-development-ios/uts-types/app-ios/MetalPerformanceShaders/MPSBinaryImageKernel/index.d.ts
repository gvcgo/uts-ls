import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as Metal from 'Metal';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * A kernel that consumes two textures and produces one texture.
 */
export class MPSBinaryImageKernel extends MetalPerformanceShaders.MPSKernel{
    /**
     * The position of the destination clip rectangle origin relative to the primary source buffer.
     */
    primaryOffset: MetalPerformanceShaders.MPSOffset
    /**
     * The position of the destination clip rectangle origin relative to the secondary source buffer.
     */
    secondaryOffset: MetalPerformanceShaders.MPSOffset
    /**
     * The edge mode to use when texture reads stray off the edge of the primary source image.
     */
    primaryEdgeMode: MetalPerformanceShaders.MPSImageEdgeMode
    /**
     * The edge mode to use when texture reads stray off the edge of the secondary source image.
     */
    secondaryEdgeMode: MetalPerformanceShaders.MPSImageEdgeMode
    /**
     * An optional clip rectangle to use when writing data. Only the pixels in the rectangle will be overwritten.
     */
    clipRect: Metal.MTLRegion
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
     * Encodes a kernel into a command buffer, out-of-place.
     * @paramLabel commandBuffer
     * @paramLabel primaryTexture
     * @paramLabel inPlaceSecondaryTexture
     * @paramLabel fallbackCopyAllocator
     */
    encode(commandBuffer: Metal.MTLCommandBuffer, primaryTexture: Metal.MTLTexture, inPlaceSecondaryTexture: Swift.UnsafeMutablePointer<Metal.MTLTexture>, fallbackCopyAllocator: (param0: [MetalPerformanceShaders.MPSKernel, Metal.MTLCommandBuffer, Metal.MTLTexture])=> Metal.MTLTexture): Swift.Bool;
    /**
     * Encodes a kernel into a command buffer, out-of-place.
     * @paramLabel commandBuffer
     * @paramLabel inPlacePrimaryTexture
     * @paramLabel secondaryTexture
     * @paramLabel fallbackCopyAllocator
     */
    encode(commandBuffer: Metal.MTLCommandBuffer, inPlacePrimaryTexture: Swift.UnsafeMutablePointer<Metal.MTLTexture>, secondaryTexture: Metal.MTLTexture, fallbackCopyAllocator: (param0: [MetalPerformanceShaders.MPSKernel, Metal.MTLCommandBuffer, Metal.MTLTexture])=> Metal.MTLTexture): Swift.Bool;
    /**
     * Encodes a kernel into a command buffer, out-of-place.
     * @paramLabel commandBuffer
     * @paramLabel primaryTexture
     * @paramLabel secondaryTexture
     * @paramLabel destinationTexture
     */
    encode(commandBuffer: Metal.MTLCommandBuffer, primaryTexture: Metal.MTLTexture, secondaryTexture: Metal.MTLTexture, destinationTexture: Metal.MTLTexture): void;
    /**
     * Encodes a kernel into a command buffer, out-of-place.
     * @paramLabel commandBuffer
     * @paramLabel primaryImage
     * @paramLabel secondaryImage
     * @paramLabel destinationImage
     */
    encode(commandBuffer: Metal.MTLCommandBuffer, primaryImage: MetalPerformanceShaders.MPSImage, secondaryImage: MetalPerformanceShaders.MPSImage, destinationImage: MetalPerformanceShaders.MPSImage): void;
    /**
     * Determines the region of the primary source texture that will be read for an encode operation.
     * @paramLabel forDestinationSize
     */
    primarySourceRegion(forDestinationSize: Metal.MTLSize): MetalPerformanceShaders.MPSRegion;
    /**
     * Determines the region of the secondary source texture that will be read for an encode operation.
     * @paramLabel forDestinationSize
     */
    secondarySourceRegion(forDestinationSize: Metal.MTLSize): MetalPerformanceShaders.MPSRegion;
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    constructor();
}