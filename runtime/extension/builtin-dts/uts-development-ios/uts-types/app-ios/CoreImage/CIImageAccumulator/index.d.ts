import * as ObjectiveC from 'ObjectiveC';
import * as CoreGraphics from 'CoreGraphics';
import * as CoreFoundation from 'CoreFoundation';
import * as CoreImage from 'CoreImage';

/**
 * An object that manages feedback-based image processing for tasks such as painting or fluid simulation.
 */
export class CIImageAccumulator extends ObjectiveC.NSObject{
    /**
     * Initializes an image accumulator with the specified extent, pixel format, and color space.
     * @paramLabel extent
     * @paramLabel format
     */
    constructor(extent: CoreFoundation.CGRect, format: CoreImage.CIFormat);
    /**
     * Initializes an image accumulator with the specified extent, pixel format, and color space.
     * @paramLabel extent
     * @paramLabel format
     * @paramLabel colorSpace
     */
    constructor(extent: CoreFoundation.CGRect, format: CoreImage.CIFormat, colorSpace: CoreGraphics.CGColorSpace);
    /**
     * The extent of the image associated with the image accumulator.
     */
    extent: CoreFoundation.CGRect
    /**
     * The pixel format of the image accumulator.
     */
    format: CoreImage.CIFormat
    /**
     * Returns the current contents of the image accumulator. 
     */
    image(): CoreImage.CIImage;
    /**
     * Updates an image accumulator with a subregion of an image object.
     * @paramLabel _
     */
    setImage(param1: CoreImage.CIImage): void;
    /**
     * Updates an image accumulator with a subregion of an image object.
     * @paramLabel _
     * @paramLabel dirtyRect
     */
    setImage(param1: CoreImage.CIImage, dirtyRect: CoreFoundation.CGRect): void;
    /**
     * Resets the accumulator, discarding any pending updates and the current content.
     */
    clear(): void;
    /**
     * Initializes an image accumulator with the specified extent, pixel format, and color space.
     */
    constructor();
}