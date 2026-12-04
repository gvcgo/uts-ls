import * as Metal from 'Metal';
import * as CoreVideo from 'CoreVideo';
import * as IOSurface from 'IOSurface';
import * as CoreImage from 'CoreImage';
import * as Swift from 'Swift';
import * as CoreFoundation from 'CoreFoundation';

/**
 * A container of image data and information for use in a custom image processor. 
 */
export interface CIImageProcessorInput<CIImageProcessorInput>{
    /**
     * The area within the input image to be processed.
     */
    region: CoreFoundation.CGRect
    /**
     * The number of bytes per row of pixels in the input image data.
     */
    bytesPerRow: Swift.Int
    /**
     * The per-pixel data format of the image to be processed.
     */
    format: CoreImage.CIFormat
    /**
     * A pointer to the image data in CPU memory to be processed.
     */
    baseAddress: Swift.UnsafeRawPointer
    /**
     * An IOSurface object containing the image data to be processed.
     */
    surface: IOSurface.IOSurfaceRef
    /**
     * A CoreVideo pixel buffer containing the image data to be processed.
     */
    pixelBuffer: CoreVideo.CVBuffer
    /**
     * A Metal texture containing the image data to be processed.
     */
    metalTexture: Metal.MTLTexture
    digest: Swift.UInt64
}