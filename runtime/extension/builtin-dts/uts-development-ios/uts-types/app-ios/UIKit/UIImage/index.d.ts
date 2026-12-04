export * from "./RenderingMode"
export * from "./ResizingMode"
export * from "./Orientation"
export * from "./Configuration"
export * from "./SymbolWeight"
export * from "./SymbolScale"
export * from "./SymbolConfiguration"

import * as ObjectiveC from 'ObjectiveC';
import * as CoreFoundation from 'CoreFoundation';
import * as CoreImage from 'CoreImage';
import * as CoreGraphics from 'CoreGraphics';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * An object that manages image data in your app.
 */
export class UIImage extends ObjectiveC.NSObject{
    /**
     * Initializes and returns an image object with the specified Core Image object and properties.
     * @paramLabel systemName
     */
    constructor(systemName: Swift.String);
    /**
     * Initializes and returns an image object with the specified Core Image object and properties.
     * @paramLabel systemName
     * @paramLabel withConfiguration
     */
    constructor(systemName: Swift.String, withConfiguration: UIKit.UIImage.Configuration);
    /**
     * Initializes and returns an image object with the specified Core Image object and properties.
     * @paramLabel systemName
     * @paramLabel compatibleWith
     */
    constructor(systemName: Swift.String, compatibleWith: UIKit.UITraitCollection);
    /**
     * Initializes and returns an image object with the specified Core Image object and properties.
     * @paramLabel named
     */
    constructor(named: Swift.String);
    /**
     * Initializes and returns an image object with the specified Core Image object and properties.
     * @paramLabel named
     * @paramLabel in
     * @paramLabel with
     */
    constructor(named: Swift.String, _in: Foundation.Bundle, _with: UIKit.UIImage.Configuration);
    /**
     * Initializes and returns an image object with the specified Core Image object and properties.
     * @paramLabel named
     * @paramLabel in
     * @paramLabel compatibleWith
     */
    constructor(named: Swift.String, _in: Foundation.Bundle, compatibleWith: UIKit.UITraitCollection);
    /**
     * Initializes and returns an image object with the specified Core Image object and properties.
     * @paramLabel contentsOfFile
     */
    constructor(contentsOfFile: Swift.String);
    /**
     * Initializes and returns an image object with the specified Core Image object and properties.
     * @paramLabel data
     */
    constructor(data: Foundation.Data);
    /**
     * Initializes and returns an image object with the specified Core Image object and properties.
     * @paramLabel data
     * @paramLabel scale
     */
    constructor(data: Foundation.Data, scale: CoreGraphics.CGFloat);
    /**
     * Initializes and returns an image object with the specified Core Image object and properties.
     * @paramLabel cgImage
     */
    constructor(cgImage: CoreGraphics.CGImage);
    /**
     * Initializes and returns an image object with the specified Core Image object and properties.
     * @paramLabel cgImage
     * @paramLabel scale
     * @paramLabel orientation
     */
    constructor(cgImage: CoreGraphics.CGImage, scale: CoreGraphics.CGFloat, orientation: UIKit.UIImage.Orientation);
    /**
     * Initializes and returns an image object with the specified Core Image object and properties.
     * @paramLabel ciImage
     */
    constructor(ciImage: CoreImage.CIImage);
    /**
     * Initializes and returns an image object with the specified Core Image object and properties.
     * @paramLabel ciImage
     * @paramLabel scale
     * @paramLabel orientation
     */
    constructor(ciImage: CoreImage.CIImage, scale: CoreGraphics.CGFloat, orientation: UIKit.UIImage.Orientation);
    /**
     * The logical dimensions, in points, for the image.
     */
    size: CoreFoundation.CGSize
    /**
     * The underlying Quartz image data.
     */
    cgImage: CoreGraphics.CGImage
    /**
     * The underlying Core Image data.
     */
    ciImage: CoreImage.CIImage
    /**
     * The orientation of the receiver’s image.
     */
    imageOrientation: UIKit.UIImage.Orientation
    /**
     * The scale factor of the image.
     */
    scale: CoreGraphics.CGFloat
    /**
     * A Boolean value that indicates whether the image is a symbol.
     */
    isSymbolImage: Swift.Bool
    /**
     * Creates and returns an animated image.
     * @paramLabel _
     * @paramLabel duration
     */
    static animatedImageNamed(param1: Swift.String, duration: Swift.Double): UIKit.UIImage;
    /**
     * Creates and returns an animated image with end caps and a specific resizing mode.
     * @paramLabel _
     * @paramLabel capInsets
     * @paramLabel duration
     */
    static animatedResizableImageNamed(param1: Swift.String, capInsets: UIKit.UIEdgeInsets, duration: Swift.Double): UIKit.UIImage;
    /**
     * Creates and returns an animated image with end caps and a specific resizing mode.
     * @paramLabel _
     * @paramLabel capInsets
     * @paramLabel resizingMode
     * @paramLabel duration
     */
    static animatedResizableImageNamed(param1: Swift.String, capInsets: UIKit.UIEdgeInsets, resizingMode: UIKit.UIImage.ResizingMode, duration: Swift.Double): UIKit.UIImage;
    /**
     * Creates and returns an animated image from an existing set of images.
     * @paramLabel with
     * @paramLabel duration
     */
    static animatedImage(_with: UIKit.UIImage[], duration: Swift.Double): UIKit.UIImage;
    /**
     * The complete array of image objects that compose the animation of an animated object.
     */
    images: UIKit.UIImage[]
    /**
     * The time interval for displaying an animated image.
     */
    duration: Swift.Double
    /**
     * Draws the entire image in the specified rectangle using the specified compositing options. 
     * @paramLabel at
     */
    draw(at: CoreFoundation.CGPoint): void;
    /**
     * Draws the entire image in the specified rectangle using the specified compositing options. 
     * @paramLabel at
     * @paramLabel blendMode
     * @paramLabel alpha
     */
    draw(at: CoreFoundation.CGPoint, blendMode: CoreGraphics.CGBlendMode, alpha: CoreGraphics.CGFloat): void;
    /**
     * Draws the entire image in the specified rectangle using the specified compositing options. 
     * @paramLabel in
     */
    draw(_in: CoreFoundation.CGRect): void;
    /**
     * Draws the entire image in the specified rectangle using the specified compositing options. 
     * @paramLabel in
     * @paramLabel blendMode
     * @paramLabel alpha
     */
    draw(_in: CoreFoundation.CGRect, blendMode: CoreGraphics.CGBlendMode, alpha: CoreGraphics.CGFloat): void;
    /**
     * Draws a tiled Quartz pattern using the receiver’s contents as the tile pattern. 
     * @paramLabel in
     */
    drawAsPattern(_in: CoreFoundation.CGRect): void;
    /**
     * Returns a new version of the image with the specified cap insets and options.
     * @paramLabel withCapInsets
     */
    resizableImage(withCapInsets: UIKit.UIEdgeInsets): UIKit.UIImage;
    /**
     * Returns a new version of the image with the specified cap insets and options.
     * @paramLabel withCapInsets
     * @paramLabel resizingMode
     */
    resizableImage(withCapInsets: UIKit.UIEdgeInsets, resizingMode: UIKit.UIImage.ResizingMode): UIKit.UIImage;
    /**
     * The end-cap insets.
     */
    capInsets: UIKit.UIEdgeInsets
    /**
     * The resizing mode of the image.
     */
    resizingMode: UIKit.UIImage.ResizingMode
    /**
     * Returns a new version of the image that uses the specified alignment insets.
     * @paramLabel _
     */
    withAlignmentRectInsets(param1: UIKit.UIEdgeInsets): UIKit.UIImage;
    /**
     * The alignment metadata for positioning the image during layout.
     */
    alignmentRectInsets: UIKit.UIEdgeInsets
    /**
     * Returns a new version of the image that uses the specified rendering mode.
     * @paramLabel _
     */
    withRenderingMode(param1: UIKit.UIImage.RenderingMode): UIKit.UIImage;
    /**
     * A setting that determines how the app renders an image.
     */
    renderingMode: UIKit.UIImage.RenderingMode
    /**
     * The preferred image renderer format for the image.
     */
    imageRendererFormat: UIKit.UIGraphicsImageRendererFormat
    /**
     * The trait collection that describes the current variant of the image.
     */
    traitCollection: UIKit.UITraitCollection
    /**
     * The image asset (if any) for the image.
     */
    imageAsset: UIKit.UIImageAsset
    /**
     * Returns a new version of the current image that flips horizontally when it’s in a right-to-left layout.
     */
    imageFlippedForRightToLeftLayoutDirection(): UIKit.UIImage;
    /**
     * A Boolean value that indicates whether the image flips in a right-to-left layout.
     */
    flipsForRightToLeftLayoutDirection: Swift.Bool
    /**
     * Returns a new version of the image that’s a mirror of the original image.
     */
    withHorizontallyFlippedOrientation(): UIKit.UIImage;
    /**
     * Creates a new image with a baseline at the specified offset from the bottom of the image.
     * @paramLabel fromBottom
     */
    withBaselineOffset(fromBottom: CoreGraphics.CGFloat): UIKit.UIImage;
    /**
     * Creates a copy of the current image object without any baseline information.
     */
    imageWithoutBaseline(): UIKit.UIImage;
    /**
     * The configuration details for the image.
     */
    configuration: UIKit.UIImage.Configuration
    /**
     * Returns a new version of the current image, replacing the current configuration attributes with the specified attributes.
     * @paramLabel _
     */
    withConfiguration(param1: UIKit.UIImage.Configuration): UIKit.UIImage;
    /**
     * The configuration details for a symbol image.
     */
    symbolConfiguration: UIKit.UIImage.SymbolConfiguration
    /**
     * Returns a new version of the current image, applying the specified configuration attributes on top of the current attributes.
     * @paramLabel _
     */
    applyingSymbolConfiguration(param1: UIKit.UIImage.SymbolConfiguration): UIKit.UIImage;
    /**
     * Returns a new version of the image with a tint color that uses the specified rendering mode.
     * @paramLabel _
     */
    withTintColor(param1: UIKit.UIColor): UIKit.UIImage;
    /**
     * Returns a new version of the image with a tint color that uses the specified rendering mode.
     * @paramLabel _
     * @paramLabel renderingMode
     */
    withTintColor(param1: UIKit.UIColor, renderingMode: UIKit.UIImage.RenderingMode): UIKit.UIImage;
    /**
     * Decodes an image synchronously and provides a new one for display in views and animations.
     */
    preparingForDisplay(): UIKit.UIImage;
    /**
     * Decodes an image asynchronously and provides a new one for display in views and animations.
     * @paramLabel completionHandler
     */
    prepareForDisplay(completionHandler: (param0: (UIKit.UIImage))=> void): void;
    byPreparingForDisplay(): UIKit.UIImage;
    /**
     * Returns a new thumbnail image at the specified size.
     * @paramLabel of
     */
    preparingThumbnail(of: CoreFoundation.CGSize): UIKit.UIImage;
    /**
     * Creates a thumbnail image at the specified size asynchronously on a background thread.
     * @paramLabel of
     * @paramLabel completionHandler
     */
    prepareThumbnail(of: CoreFoundation.CGSize, completionHandler: (param0: (UIKit.UIImage))=> void): void;
    /**
     * @paramLabel ofSize
     */
    byPreparingThumbnail(ofSize: CoreFoundation.CGSize): UIKit.UIImage;
    /**
     * Initializes and returns an image object with the specified Core Image object and properties.
     */
    constructor();
    /**
     * Returns a data object that contains the specified image in PNG format.
     */
    pngData(): Foundation.Data;
    /**
     * Returns a data object that contains the specified image in JPEG format.
     * @paramLabel compressionQuality
     */
    jpegData(compressionQuality: CoreGraphics.CGFloat): Foundation.Data;
    /**
     * The standard image for indicating user-initiated actions.
     */
    static actions: UIKit.UIImage
    /**
     * The standard image for indicating the addition of content.
     */
    static add: UIKit.UIImage
    /**
     * The standard image for indicating the removal of content.
     */
    static remove: UIKit.UIImage
    /**
     * The standard image for a checkmark on a filled-circle background.
     */
    static checkmark: UIKit.UIImage
    /**
     * The standard image for a checkmark on a tinted circle with a white-stroked border.
     */
    static strokedCheckmark: UIKit.UIImage
    /**
     * Creates and returns a new image object with the specified cap values.
     * @paramLabel withLeftCapWidth
     * @paramLabel topCapHeight
     */
    stretchableImage(withLeftCapWidth: Swift.Int, topCapHeight: Swift.Int): UIKit.UIImage;
    /**
     * The horizontal end-cap size.
     */
    leftCapWidth: Swift.Int
    /**
     * The vertical end-cap size.
     */
    topCapHeight: Swift.Int
    /**
     * Initializes and returns an image object with the specified Core Image object and properties.
     * @paramLabel imageLiteralResourceName
     */
    constructor(imageLiteralResourceName: Swift.String);
    /**
     * The position of the baseline relative to the bottom of the image.
     */
    baselineOffsetFromBottom: CoreGraphics.CGFloat
    /**
     * Initializes and returns an image object with the specified Core Image object and properties.
     * @paramLabel systemName
     * @paramLabel variableValue
     * @paramLabel configuration
     */
    constructor(systemName: Swift.String, variableValue: Swift.Double, configuration: UIKit.UIImage.Configuration);
    /**
     * Initializes and returns an image object with the specified Core Image object and properties.
     * @paramLabel named
     * @paramLabel in
     * @paramLabel variableValue
     * @paramLabel configuration
     */
    constructor(named: Swift.String, _in: Foundation.Bundle, variableValue: Swift.Double, configuration: UIKit.UIImage.Configuration);
}