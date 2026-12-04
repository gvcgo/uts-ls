import * as CoreGraphics from 'CoreGraphics';
import * as Swift from 'Swift';
import * as Accelerate from 'Accelerate';

/**
 * The description of a Core Graphics image.
 */
export class vImage_CGImageFormat{
    /**
     * Creates an empty Core Graphics image format.
     */
    constructor();
    /**
     * Creates an empty Core Graphics image format.
     * @paramLabel bitsPerComponent
     * @paramLabel bitsPerPixel
     * @paramLabel colorSpace
     * @paramLabel bitmapInfo
     * @paramLabel version
     * @paramLabel decode
     * @paramLabel renderingIntent
     */
    constructor(bitsPerComponent: Swift.UInt32, bitsPerPixel: Swift.UInt32, colorSpace: Swift.Unmanaged<Swift.Unmanaged>, bitmapInfo: CoreGraphics.CGBitmapInfo, version: Swift.UInt32, decode: Swift.UnsafePointer<Swift.UnsafePointer>, renderingIntent: CoreGraphics.CGColorRenderingIntent);
    /**
     * Creates an empty Core Graphics image format.
     * @paramLabel cgImage
     */
    constructor(cgImage: CoreGraphics.CGImage);
    /**
     * Creates an empty Core Graphics image format.
     * @paramLabel bitsPerComponent
     * @paramLabel bitsPerPixel
     * @paramLabel colorSpace
     * @paramLabel bitmapInfo
     * @paramLabel renderingIntent
     */
    constructor(bitsPerComponent: Swift.Int, bitsPerPixel: Swift.Int, colorSpace: CoreGraphics.CGColorSpace, bitmapInfo: CoreGraphics.CGBitmapInfo, renderingIntent: CoreGraphics.CGColorRenderingIntent);
    /**
     * The number of color and alpha channels.
     */
    componentCount: Swift.Int
}