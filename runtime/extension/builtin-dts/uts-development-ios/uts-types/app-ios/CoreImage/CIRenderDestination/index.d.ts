import * as ObjectiveC from 'ObjectiveC';
import * as CoreGraphics from 'CoreGraphics';
import * as Swift from 'Swift';
import * as Metal from 'Metal';
import * as IOSurface from 'IOSurface';
import * as CoreVideo from 'CoreVideo';
import * as CoreImage from 'CoreImage';

/**
 * A specification for configuring all attributes of a render task's destination and issuing asynchronous render tasks.
 */
export class CIRenderDestination extends ObjectiveC.NSObject{
    /**
     * Creates a render destination based on a client-managed buffer.
     * @paramLabel pixelBuffer
     */
    constructor(pixelBuffer: CoreVideo.CVBuffer);
    /**
     * Creates a render destination based on a client-managed buffer.
     * @paramLabel ioSurface
     */
    constructor(ioSurface: IOSurface.IOSurface);
    /**
     * Creates a render destination based on a client-managed buffer.
     * @paramLabel mtlTexture
     * @paramLabel commandBuffer
     */
    constructor(mtlTexture: Metal.MTLTexture, commandBuffer: Metal.MTLCommandBuffer);
    /**
     * Creates a render destination based on a client-managed buffer.
     * @paramLabel width
     * @paramLabel height
     * @paramLabel pixelFormat
     * @paramLabel commandBuffer
     * @paramLabel mtlTextureProvider
     */
    constructor(width: Swift.Int, height: Swift.Int, pixelFormat: Metal.MTLPixelFormat, commandBuffer: Metal.MTLCommandBuffer, mtlTextureProvider: (param0: void)=> Metal.MTLTexture);
    /**
     * Creates a render destination based on a client-managed buffer.
     * @paramLabel glTexture
     * @paramLabel target
     * @paramLabel width
     * @paramLabel height
     */
    constructor(glTexture: Swift.UInt32, target: Swift.UInt32, width: Swift.Int, height: Swift.Int);
    /**
     * Creates a render destination based on a client-managed buffer.
     * @paramLabel bitmapData
     * @paramLabel width
     * @paramLabel height
     * @paramLabel bytesPerRow
     * @paramLabel format
     */
    constructor(bitmapData: Swift.UnsafeMutableRawPointer, width: Swift.Int, height: Swift.Int, bytesPerRow: Swift.Int, format: CoreImage.CIFormat);
    /**
     * The render destination's row width.
     */
    width: Swift.Int
    /**
     * The render destination's buffer height.
     */
    height: Swift.Int
    /**
     * The render destination's representation of alpha (transparency) values.
     */
    alphaMode: CoreImage.CIRenderDestinationAlphaMode
    /**
     * Indicator of whether the destination is flipped.
     */
    isFlipped: Swift.Bool
    /**
     * Indicator of whether or not the destination dithers.
     */
    isDithered: Swift.Bool
    /**
     * Indicator of whether or not the destination clamps.
     */
    isClamped: Swift.Bool
    /**
     * The destination's color space.
     */
    colorSpace: CoreGraphics.CGColorSpace
    /**
     * The destination's blend kernel.
     */
    blendKernel: CoreImage.CIBlendKernel
    /**
     * Indicator of whether to blend in the destination's color space.
     */
    blendsInDestinationColorSpace: Swift.Bool
    /**
     * Creates a render destination based on a client-managed buffer.
     */
    constructor();
}