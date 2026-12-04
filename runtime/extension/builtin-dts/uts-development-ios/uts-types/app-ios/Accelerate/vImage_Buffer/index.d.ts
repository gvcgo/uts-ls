import * as CoreGraphics from 'CoreGraphics';
import * as CoreFoundation from 'CoreFoundation';
import * as Swift from 'Swift';
import * as Accelerate from 'Accelerate';

/**
 * An image buffer that stores an image’s pixel data, dimensions, and row stride.
 */
export class vImage_Buffer{
    /**
     * Creates a new buffer with the contents of a Core Graphics image using the supplied image format.
     */
    constructor();
    /**
     * Creates a new buffer with the contents of a Core Graphics image using the supplied image format.
     * @paramLabel data
     * @paramLabel height
     * @paramLabel width
     * @paramLabel rowBytes
     */
    constructor(data: Swift.UnsafeMutableRawPointer, height: Swift.UInt, width: Swift.UInt, rowBytes: Swift.Int);
    /**
     * Creates a new buffer with the contents of a Core Graphics image using the supplied image format.
     * @paramLabel size
     * @paramLabel bitsPerPixel
     */
    constructor(size: CoreFoundation.CGSize, bitsPerPixel: Swift.UInt32);
    /**
     * The size of the image, in pixels.
     */
    size: CoreFoundation.CGSize
    /**
     * Returns the preferred alignment and row bytes for a specified size and bits per pixel.
     * @paramLabel width
     * @paramLabel height
     * @paramLabel bitsPerPixel
     */
    static preferredAlignmentAndRowBytes(width: Swift.Int, height: Swift.Int, bitsPerPixel: Swift.UInt32): [Swift.Int, Swift.Int];
    /**
     * Creates a new buffer with the contents of a Core Graphics image using the supplied image format.
     * @paramLabel width
     * @paramLabel height
     * @paramLabel bitsPerPixel
     */
    constructor(width: Swift.Int, height: Swift.Int, bitsPerPixel: Swift.UInt32);
    /**
     * Frees the resources associated with the vImage buffer.
     */
    free(): void;
    /**
     * Creates a new buffer with the contents of a Core Graphics image using the supplied image format.
     * @paramLabel cgImage
     * @paramLabel flags
     */
    constructor(cgImage: CoreGraphics.CGImage, flags: Accelerate.vImage.Options);
    /**
     * Creates a new buffer with the contents of a Core Graphics image using the supplied image format.
     * @paramLabel cgImage
     * @paramLabel format
     * @paramLabel flags
     */
    constructor(cgImage: CoreGraphics.CGImage, format: Accelerate.vImage_CGImageFormat, flags: Accelerate.vImage.Options);
    /**
     * Creates a Core Graphics image from the vImage buffer.
     * @paramLabel format
     * @paramLabel flags
     */
    createCGImage(format: Accelerate.vImage_CGImageFormat, flags: Accelerate.vImage.Options): CoreGraphics.CGImage;
    /**
     * Copies the contents of a vImage buffer to the specified destination buffer.
     * @paramLabel destinationBuffer
     * @paramLabel pixelSize
     * @paramLabel flags
     */
    copy(destinationBuffer: Accelerate.vImage_Buffer, pixelSize: Swift.Int, flags: Accelerate.vImage.Options): void;
}