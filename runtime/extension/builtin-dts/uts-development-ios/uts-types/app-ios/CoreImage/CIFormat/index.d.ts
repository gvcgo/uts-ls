import * as Swift from 'Swift';
import * as CoreImage from 'CoreImage';

/**
 * Pixel data formats for image input, output, and processing.
 */
export class CIFormat{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.Int32);
    rawValue: Swift.Int32
    /**
     * A 32-bit-per-pixel, fixed-point pixel format in which the alpha value precedes the red, green, and blue color components.
     */
    static ARGB8: CoreImage.CIFormat
    /**
     * A 32-bit-per-pixel, fixed-point pixel format in which the blue, green, and red color components precede the alpha value.
     */
    static BGRA8: CoreImage.CIFormat
    /**
     * A 32-bit-per-pixel, fixed-point pixel format in which the red, green, and blue color components precede the alpha value.
     */
    static RGBA8: CoreImage.CIFormat
    /**
     * A 32-bit-per-pixel, fixed-point pixel format in which the alpha value precedes the blue, green, and red color components.
     */
    static ABGR8: CoreImage.CIFormat
    /**
     * A 64-bit-per-pixel, floating-point pixel format.
     */
    static RGBAh: CoreImage.CIFormat
    /**
     * A 64-bit-per-pixel, fixed-point pixel format.
     */
    static RGBA16: CoreImage.CIFormat
    /**
     * A 128-bit-per-pixel, floating-point pixel format.
     */
    static RGBAf: CoreImage.CIFormat
    /**
     * An 8-bit-per-pixel, fixed-point pixel format in which the sole component is alpha.
     */
    static A8: CoreImage.CIFormat
    /**
     * A 16-bit-per-pixel, fixed-point pixel format in which the sole component is alpha.
     */
    static A16: CoreImage.CIFormat
    /**
     * A 16-bit-per-pixel, half-width floating-point pixel format in which the sole component is alpha.
     */
    static Ah: CoreImage.CIFormat
    /**
     * A 32-bit-per-pixel, full-width floating-point pixel format in which the sole component is alpha.
     */
    static Af: CoreImage.CIFormat
    /**
     * An 8-bit-per-pixel, fixed-point pixel format in which the sole component is a red color value.
     */
    static R8: CoreImage.CIFormat
    /**
     * A 16-bit-per-pixel, fixed-point pixel format in which the sole component is a red color value.
     */
    static R16: CoreImage.CIFormat
    /**
     * A 16-bit-per-pixel, floating-point pixel format in which the sole component is a red color value.
     */
    static Rh: CoreImage.CIFormat
    /**
     * A 32-bit-per-pixel, floating-point pixel format in which the sole component is a red color value.
     */
    static Rf: CoreImage.CIFormat
    /**
     * A 16-bit-per-pixel, fixed-point pixel format with only red and green color components.
     */
    static RG8: CoreImage.CIFormat
    /**
     * A 32-bit-per-pixel, fixed-point pixel format with only red and green color components.
     */
    static RG16: CoreImage.CIFormat
    /**
     * A 32-bit-per-pixel, floating-point pixel format with only red and green color components.
     */
    static RGh: CoreImage.CIFormat
    /**
     * A 64-bit-per-pixel, floating-point pixel format with only red and green color components.
     */
    static RGf: CoreImage.CIFormat
    /**
     * An 8-bit-per-pixel, fixed-point pixel format in which the sole component is luminance.
     */
    static L8: CoreImage.CIFormat
    /**
     * A 16-bit-per-pixel, fixed-point pixel format in which the sole component is luminance.
     */
    static L16: CoreImage.CIFormat
    /**
     * A 16-bit-per-pixel, half-width floating-point pixel format in which the sole component is luminance.
     */
    static Lh: CoreImage.CIFormat
    /**
     * A 32-bit-per-pixel, full-width floating-point pixel format in which the sole component is luminance.
     */
    static Lf: CoreImage.CIFormat
    /**
     * A 16-bit-per-pixel, fixed-point pixel format with only 8-bit luminance and alpha components.
     */
    static LA8: CoreImage.CIFormat
    /**
     * A 32-bit-per-pixel, fixed-point pixel format with only 16-bit luminance and alpha components.
     */
    static LA16: CoreImage.CIFormat
    /**
     * A 32-bit-per-pixel, half-width floating-point pixel format with 16-bit luminance and alpha components.
     */
    static LAh: CoreImage.CIFormat
    /**
     * A 64-bit-per-pixel, full-width floating-point pixel format with 32-bit luminance and alpha components.
     */
    static LAf: CoreImage.CIFormat
}