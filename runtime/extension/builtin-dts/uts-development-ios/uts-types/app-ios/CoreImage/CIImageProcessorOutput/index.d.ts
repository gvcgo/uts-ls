import * as Metal from 'Metal';
import * as CoreVideo from 'CoreVideo';
import * as IOSurface from 'IOSurface';
import * as CoreImage from 'CoreImage';
import * as Swift from 'Swift';
import * as CoreFoundation from 'CoreFoundation';

/**
 * A container for writing image data and information produced by a custom image processor. 
 */
export interface CIImageProcessorOutput<CIImageProcessorOutput>{
    /**
     * The rectangular region of the output image that your processor must provide.
     */
    region: CoreFoundation.CGRect
    /**
     * The number of bytes per row of pixels for the output image.
     */
    bytesPerRow: Swift.Int
    /**
     * The per-pixel data format expected of the output image.
     */
    format: CoreImage.CIFormat
    /**
     * A pointer to CPU memory at which to write output pixel data.
     */
    baseAddress: Swift.UnsafeMutableRawPointer
    /**
     * An IOSurface object to which you can write output pixel data.
     */
    surface: IOSurface.IOSurfaceRef
    /**
     * A CoreVideo pixel buffer to which you can write output pixel data.
     */
    pixelBuffer: CoreVideo.CVBuffer
    /**
     * A Metal texture to which you can write output pixel data.
     */
    metalTexture: Metal.MTLTexture
    /**
     * A command buffer to use for image processing using Metal.
     */
    metalCommandBuffer: Metal.MTLCommandBuffer
    digest: Swift.UInt64
}