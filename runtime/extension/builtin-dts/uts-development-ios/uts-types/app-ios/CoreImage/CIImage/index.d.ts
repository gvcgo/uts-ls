import * as ObjectiveC from 'ObjectiveC';
import * as CoreVideo from 'CoreVideo';
import * as IOSurface from 'IOSurface';
import * as Metal from 'Metal';
import * as CoreFoundation from 'CoreFoundation';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as ImageIO from 'ImageIO';
import * as CoreGraphics from 'CoreGraphics';
import * as CoreImage from 'CoreImage';

/**
 * A representation of an image to be processed or produced by Core Image filters.
 */
export class CIImage extends ObjectiveC.NSObject{
    /**
     * Creates and returns an empty image object.
     */
    static empty(): CoreImage.CIImage;
    static black: CoreImage.CIImage
    static white: CoreImage.CIImage
    static gray: CoreImage.CIImage
    static red: CoreImage.CIImage
    static green: CoreImage.CIImage
    static blue: CoreImage.CIImage
    static cyan: CoreImage.CIImage
    static magenta: CoreImage.CIImage
    static yellow: CoreImage.CIImage
    static clear: CoreImage.CIImage
    /**
     * Initializes an image object with the specified UIKit image object, using the specified options.
     * @paramLabel cgImage
     */
    constructor(cgImage: CoreGraphics.CGImage);
    /**
     * Initializes an image object with the specified UIKit image object, using the specified options.
     * @paramLabel cgImage
     * @paramLabel options
     */
    constructor(cgImage: CoreGraphics.CGImage, options: );
    /**
     * Initializes an image object with the specified UIKit image object, using the specified options.
     * @paramLabel cgImageSource
     * @paramLabel index
     * @paramLabel options
     */
    constructor(cgImageSource: ImageIO.CGImageSource, index: Swift.Int, options: );
    /**
     * Initializes an image object with the specified UIKit image object, using the specified options.
     * @paramLabel data
     */
    constructor(data: Foundation.Data);
    /**
     * Initializes an image object with the specified UIKit image object, using the specified options.
     * @paramLabel data
     * @paramLabel options
     */
    constructor(data: Foundation.Data, options: );
    /**
     * Initializes an image object with the specified UIKit image object, using the specified options.
     * @paramLabel bitmapData
     * @paramLabel bytesPerRow
     * @paramLabel size
     * @paramLabel format
     * @paramLabel colorSpace
     */
    constructor(bitmapData: Foundation.Data, bytesPerRow: Swift.Int, size: CoreFoundation.CGSize, format: CoreImage.CIFormat, colorSpace: CoreGraphics.CGColorSpace);
    /**
     * Initializes an image object with the specified UIKit image object, using the specified options.
     * @paramLabel texture
     * @paramLabel size
     * @paramLabel flipped
     * @paramLabel colorSpace
     */
    constructor(texture: Swift.UInt32, size: CoreFoundation.CGSize, flipped: Swift.Bool, colorSpace: CoreGraphics.CGColorSpace);
    /**
     * Initializes an image object with the specified UIKit image object, using the specified options.
     * @paramLabel mtlTexture
     * @paramLabel options
     */
    constructor(mtlTexture: Metal.MTLTexture, options: );
    /**
     * Initializes an image object with the specified UIKit image object, using the specified options.
     * @paramLabel contentsOf
     */
    constructor(contentsOf: Foundation.URL);
    /**
     * Initializes an image object with the specified UIKit image object, using the specified options.
     * @paramLabel contentsOf
     * @paramLabel options
     */
    constructor(contentsOf: Foundation.URL, options: );
    /**
     * Initializes an image object with the specified UIKit image object, using the specified options.
     * @paramLabel ioSurface
     */
    constructor(ioSurface: IOSurface.IOSurfaceRef);
    /**
     * Initializes an image object with the specified UIKit image object, using the specified options.
     * @paramLabel ioSurface
     * @paramLabel options
     */
    constructor(ioSurface: IOSurface.IOSurfaceRef, options: );
    /**
     * Initializes an image object with the specified UIKit image object, using the specified options.
     * @paramLabel cvImageBuffer
     */
    constructor(cvImageBuffer: CoreVideo.CVBuffer);
    /**
     * Initializes an image object with the specified UIKit image object, using the specified options.
     * @paramLabel cvImageBuffer
     * @paramLabel options
     */
    constructor(cvImageBuffer: CoreVideo.CVBuffer, options: );
    /**
     * Initializes an image object with the specified UIKit image object, using the specified options.
     * @paramLabel cvPixelBuffer
     */
    constructor(cvPixelBuffer: CoreVideo.CVBuffer);
    /**
     * Initializes an image object with the specified UIKit image object, using the specified options.
     * @paramLabel cvPixelBuffer
     * @paramLabel options
     */
    constructor(cvPixelBuffer: CoreVideo.CVBuffer, options: );
    /**
     * Initializes an image object with the specified UIKit image object, using the specified options.
     * @paramLabel color
     */
    constructor(color: CoreImage.CIColor);
    /**
     * Returns a new image that represents the original image after applying an affine transform.
     * @paramLabel by
     */
    transformed(by: CoreFoundation.CGAffineTransform): CoreImage.CIImage;
    /**
     * Returns a new image that represents the original image after applying an affine transform.
     * @paramLabel by
     * @paramLabel highQualityDownsample
     */
    transformed(by: CoreFoundation.CGAffineTransform, highQualityDownsample: Swift.Bool): CoreImage.CIImage;
    /**
     * Transforms the original image by a given 
 and returns the result.
     * @paramLabel forExifOrientation
     */
    oriented(forExifOrientation: Swift.Int32): CoreImage.CIImage;
    /**
     * The affine transform for changing the image to the given orientation.
     * @paramLabel forExifOrientation
     */
    orientationTransform(forExifOrientation: Swift.Int32): CoreFoundation.CGAffineTransform;
    /**
     * Transforms the original image by a given 
 and returns the result.
     * @paramLabel _
     */
    oriented(param1: ImageIO.CGImagePropertyOrientation): CoreImage.CIImage;
    /**
     * The affine transform for changing the image to the given orientation.
     * @paramLabel for
     */
    orientationTransform(_for: ImageIO.CGImagePropertyOrientation): CoreFoundation.CGAffineTransform;
    /**
     * Returns a new image created by compositing the original image over the specified destination image.
     * @paramLabel over
     */
    composited(over: CoreImage.CIImage): CoreImage.CIImage;
    /**
     * Returns a new image with a cropped portion of the original image.
     * @paramLabel to
     */
    cropped(to: CoreFoundation.CGRect): CoreImage.CIImage;
    /**
     * Returns a new image created by making the pixel colors along its edges extend infinitely in all directions.
     */
    clampedToExtent(): CoreImage.CIImage;
    /**
     * Returns a new image created by cropping to a specified area, then making the pixel colors along the edges of the cropped image extend infinitely in all directions.
     * @paramLabel to
     */
    clamped(to: CoreFoundation.CGRect): CoreImage.CIImage;
    /**
     * Applies the filter to an image and returns the output.
     * @paramLabel _
     * @paramLabel parameters
     */
    applyingFilter(param1: Swift.String, parameters: ): CoreImage.CIImage;
    /**
     * Applies the filter to an image and returns the output.
     * @paramLabel _
     */
    applyingFilter(param1: Swift.String): CoreImage.CIImage;
    /**
     * Returns a new image created by color matching from the specified color space to the context’s working color space.
     * @paramLabel from
     */
    matchedToWorkingSpace(from: CoreGraphics.CGColorSpace): CoreImage.CIImage;
    /**
     * Returns a new image created by color matching from the context’s working color space to the specified color space.
     * @paramLabel to
     */
    matchedFromWorkingSpace(to: CoreGraphics.CGColorSpace): CoreImage.CIImage;
    /**
     * Returns a new image created by multiplying the image’s RGB values by its alpha values.
     */
    premultiplyingAlpha(): CoreImage.CIImage;
    /**
     * Returns a new image created by dividing the image’s RGB values by its alpha values.
     */
    unpremultiplyingAlpha(): CoreImage.CIImage;
    /**
     * Returns a new image created by setting all alpha values to 1.0 within the specified rectangle and to 0.0 outside of that area.
     * @paramLabel in
     */
    settingAlphaOne(_in: CoreFoundation.CGRect): CoreImage.CIImage;
    /**
     * Returns a new image created by applying a Gaussian Blur filter to the image.
     * @paramLabel sigma
     */
    applyingGaussianBlur(sigma: Swift.Double): CoreImage.CIImage;
    /**
     * Returns a new image created by adding the specified metadata properties to the image.
     * @paramLabel _
     */
    settingProperties(param1: ): CoreImage.CIImage;
    /**
     * Samples the image using bilinear interpolation and returns the result.
     */
    samplingLinear(): CoreImage.CIImage;
    /**
     * Samples the image using nearest-neighbor and returns the result.
     */
    samplingNearest(): CoreImage.CIImage;
    /**
     * Returns a new image created by inserting a cacheable intermediate.
     */
    insertingIntermediate(): CoreImage.CIImage;
    /**
     * Returns a new image created by inserting a cacheable intermediate.
     * @paramLabel cache
     */
    insertingIntermediate(cache: Swift.Bool): CoreImage.CIImage;
    /**
     * A rectangle that specifies the extent of the image.
     */
    extent: CoreFoundation.CGRect
    /**
     * A dictionary containing metadata about the image.
     */
    properties: 
    /**
     * The URL from which the image was loaded.
     */
    url: Foundation.URL
    /**
     * The color space of the image.
     */
    colorSpace: CoreGraphics.CGColorSpace
    /**
     * The CoreVideo pixel buffer this image was created from, if applicable.
     */
    pixelBuffer: CoreVideo.CVBuffer
    /**
     * The CoreGraphics image object this image was created from, if applicable.
     */
    cgImage: CoreGraphics.CGImage
    /**
     * Returns the region of interest for the filter chain that generates the image.
     * @paramLabel for
     * @paramLabel in
     */
    regionOfInterest(_for: CoreImage.CIImage, _in: CoreFoundation.CGRect): CoreFoundation.CGRect;
    /**
     * Initializes an image object with the specified UIKit image object, using the specified options.
     */
    constructor();
    /**
     * Returns a subset of automatically selected and configured filters for adjusting the image.
     */
    autoAdjustmentFilters(): CoreImage.CIFilter[];
    /**
     * Returns a subset of automatically selected and configured filters for adjusting the image.
     * @paramLabel options
     */
    autoAdjustmentFilters(options: ): CoreImage.CIFilter[];
    convertingWorkingSpaceToLab(): CoreImage.CIImage;
    convertingLabToWorkingSpace(): CoreImage.CIImage;
    /**
     * Initializes an image object with the specified UIKit image object, using the specified options.
     * @paramLabel imageProvider
     * @paramLabel size
     * @paramLabel _
     * @paramLabel format
     * @paramLabel colorSpace
     * @paramLabel options
     */
    constructor(imageProvider: any, size: Swift.Int, param3: Swift.Int, format: CoreImage.CIFormat, colorSpace: CoreGraphics.CGColorSpace, options: );
}