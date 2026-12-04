import * as Swift from 'Swift';
import * as CoreGraphics from 'CoreGraphics';

/**
 * Component information for a bitmap image.
 */
export class CGBitmapInfo{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt32);
    rawValue: Swift.UInt32
    /**
     * The alpha information mask. Use this to extract alpha information that specifies whether a bitmap contains an alpha channel and how the alpha channel is generated.
     */
    static alphaInfoMask: CoreGraphics.CGBitmapInfo
    static floatInfoMask: CoreGraphics.CGBitmapInfo
    /**
     * The components of a bitmap are floating-point values.
     */
    static floatComponents: CoreGraphics.CGBitmapInfo
    /**
     * The byte ordering of pixel formats.
     */
    static byteOrderMask: CoreGraphics.CGBitmapInfo
    /**
     * The default byte order. 
     */
    static byteOrderDefault: CoreGraphics.CGBitmapInfo
    /**
     * 16-bit, little endian format.
     */
    static byteOrder16Little: CoreGraphics.CGBitmapInfo
    /**
     * 32-bit, little endian format.
     */
    static byteOrder32Little: CoreGraphics.CGBitmapInfo
    /**
     * 16-bit, big endian format.
     */
    static byteOrder16Big: CoreGraphics.CGBitmapInfo
    /**
     * 32-bit, big endian format.
     */
    static byteOrder32Big: CoreGraphics.CGBitmapInfo
}