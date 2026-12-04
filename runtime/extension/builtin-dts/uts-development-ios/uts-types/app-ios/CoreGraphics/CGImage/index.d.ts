import * as CoreFoundation from 'CoreFoundation';
import * as CoreGraphics from 'CoreGraphics';
import * as Swift from 'Swift';

/**
 * A bitmap image or image mask.
 */
export class CGImage{
    /**
     * Returns the type identifier for CGImage objects.
     */
    static typeID: Swift.UInt
    /**
     * Returns a composite image of the specified windows.
     * @paramLabel width
     * @paramLabel height
     * @paramLabel bitsPerComponent
     * @paramLabel bitsPerPixel
     * @paramLabel bytesPerRow
     * @paramLabel space
     * @paramLabel bitmapInfo
     * @paramLabel provider
     * @paramLabel decode
     * @paramLabel shouldInterpolate
     * @paramLabel intent
     */
    constructor(width: Swift.Int, height: Swift.Int, bitsPerComponent: Swift.Int, bitsPerPixel: Swift.Int, bytesPerRow: Swift.Int, space: CoreGraphics.CGColorSpace, bitmapInfo: CoreGraphics.CGBitmapInfo, provider: CoreGraphics.CGDataProvider, decode: Swift.UnsafePointer<CoreGraphics.CGFloat>, shouldInterpolate: Swift.Bool, intent: CoreGraphics.CGColorRenderingIntent);
    /**
     * Returns a composite image of the specified windows.
     * @paramLabel maskWidth
     * @paramLabel height
     * @paramLabel bitsPerComponent
     * @paramLabel bitsPerPixel
     * @paramLabel bytesPerRow
     * @paramLabel provider
     * @paramLabel decode
     * @paramLabel shouldInterpolate
     */
    constructor(maskWidth: Swift.Int, height: Swift.Int, bitsPerComponent: Swift.Int, bitsPerPixel: Swift.Int, bytesPerRow: Swift.Int, provider: CoreGraphics.CGDataProvider, decode: Swift.UnsafePointer<CoreGraphics.CGFloat>, shouldInterpolate: Swift.Bool);
    /**
     * Creates a bitmap image by masking an existing bitmap image with the provided color values.
     */
    copy(): CoreGraphics.CGImage;
    /**
     * Returns a composite image of the specified windows.
     * @paramLabel jpegDataProviderSource
     * @paramLabel decode
     * @paramLabel shouldInterpolate
     * @paramLabel intent
     */
    constructor(jpegDataProviderSource: CoreGraphics.CGDataProvider, decode: Swift.UnsafePointer<CoreGraphics.CGFloat>, shouldInterpolate: Swift.Bool, intent: CoreGraphics.CGColorRenderingIntent);
    /**
     * Returns a composite image of the specified windows.
     * @paramLabel pngDataProviderSource
     * @paramLabel decode
     * @paramLabel shouldInterpolate
     * @paramLabel intent
     */
    constructor(pngDataProviderSource: CoreGraphics.CGDataProvider, decode: Swift.UnsafePointer<CoreGraphics.CGFloat>, shouldInterpolate: Swift.Bool, intent: CoreGraphics.CGColorRenderingIntent);
    /**
     * Creates a bitmap image using the data contained within a subregion of an existing bitmap image.
     * @paramLabel to
     */
    cropping(to: CoreFoundation.CGRect): CoreGraphics.CGImage;
    /**
     * Creates a bitmap image from an existing image and an image mask.
     * @paramLabel _
     */
    masking(param1: CoreGraphics.CGImage): CoreGraphics.CGImage;
    /**
     * Creates a bitmap image by masking an existing bitmap image with the provided color values.
     * @paramLabel colorSpace
     */
    copy(colorSpace: CoreGraphics.CGColorSpace): CoreGraphics.CGImage;
    /**
     * Returns whether a bitmap image is an image mask.
     */
    isMask: Swift.Bool
    /**
     * Returns the width of a bitmap image.
     */
    width: Swift.Int
    /**
     * Returns the height of a bitmap image.
     */
    height: Swift.Int
    /**
     * Returns the number of bits allocated for a single color component of a bitmap image.
     */
    bitsPerComponent: Swift.Int
    /**
     * Returns the number of bits allocated for a single pixel in a bitmap image.
     */
    bitsPerPixel: Swift.Int
    /**
     * Returns the number of bytes allocated for a single row of a bitmap image.
     */
    bytesPerRow: Swift.Int
    /**
     * Return the color space for a bitmap image.
     */
    colorSpace: CoreGraphics.CGColorSpace
    /**
     * Returns the alpha channel information for a bitmap image.
     */
    alphaInfo: CoreGraphics.CGImageAlphaInfo
    /**
     * Returns the data provider for a bitmap image.
     */
    dataProvider: CoreGraphics.CGDataProvider
    /**
     * Returns the decode array for a bitmap image.
     */
    decode: Swift.UnsafePointer<CoreGraphics.CGFloat>
    /**
     * Returns the interpolation setting for a bitmap image.
     */
    shouldInterpolate: Swift.Bool
    /**
     * Returns the rendering intent setting for a bitmap image.
     */
    renderingIntent: CoreGraphics.CGColorRenderingIntent
    /**
     * Returns the bitmap information for a bitmap image.
     */
    bitmapInfo: CoreGraphics.CGBitmapInfo
    byteOrderInfo: CoreGraphics.CGImageByteOrderInfo
    pixelFormatInfo: CoreGraphics.CGImagePixelFormatInfo
    /**
     * The Universal Type Identifier for the image.
     */
    utType: CoreFoundation.CFString
    /**
     * Creates a bitmap image by masking an existing bitmap image with the provided color values.
     * @paramLabel maskingColorComponents
     */
    copy(maskingColorComponents: CoreGraphics.CGFloat[]): CoreGraphics.CGImage;
}