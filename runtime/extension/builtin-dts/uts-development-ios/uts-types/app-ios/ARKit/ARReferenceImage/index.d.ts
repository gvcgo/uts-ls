import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as CoreVideo from 'CoreVideo';
import * as ImageIO from 'ImageIO';
import * as CoreGraphics from 'CoreGraphics';
import * as ARKit from 'ARKit';
import * as CoreFoundation from 'CoreFoundation';
import * as Swift from 'Swift';

/**
 * A 2D image that you want ARKit to detect in the physical environment. 
 */
export class ARReferenceImage extends ObjectiveC.NSObject{
    /**
     * A descriptive name for the image.
     */
    name: Swift.String
    /**
     * The real-world dimensions, in meters, of the image.
     */
    physicalSize: CoreFoundation.CGSize
    /**
     * The AR resource group name for this image.
     */
    resourceGroupName: Swift.String
    /**
     * Determines whether the reference image is valid.
     * @paramLabel completionHandler
     */
    validate(completionHandler: (param0: (Error))=> void): void;
    /**
     * Determines whether the reference image is valid.
     */
    validate(): void;
    /**
     * Creates a new reference image from a Core Video pixel buffer.
     * @paramLabel _
     * @paramLabel orientation
     * @paramLabel physicalWidth
     */
    constructor(param1: CoreGraphics.CGImage, orientation: ImageIO.CGImagePropertyOrientation, physicalWidth: CoreGraphics.CGFloat);
    /**
     * Creates a new reference image from a Core Video pixel buffer.
     * @paramLabel _
     * @paramLabel orientation
     * @paramLabel physicalWidth
     */
    constructor(param1: CoreVideo.CVBuffer, orientation: ImageIO.CGImagePropertyOrientation, physicalWidth: CoreGraphics.CGFloat);
    /**
     * Loads all reference images in the specified AR Resource Group in your Xcode project's asset catalog.
     * @paramLabel inGroupNamed
     * @paramLabel bundle
     */
    static referenceImages(inGroupNamed: Swift.String, bundle: Foundation.Bundle): Swift.Set<ARKit.ARReferenceImage>;
}