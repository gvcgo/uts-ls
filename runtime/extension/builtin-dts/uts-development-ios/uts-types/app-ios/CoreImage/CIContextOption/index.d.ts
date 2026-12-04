import * as Swift from 'Swift';
import * as CoreImage from 'CoreImage';

export class CIContextOption{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    /**
     * A key for the color space to use for images before they are rendered to the context.
     */
    static outputColorSpace: CoreImage.CIContextOption
    /**
     * A key for the color space to use for image operations.
     */
    static workingColorSpace: CoreImage.CIContextOption
    /**
     * An option for the color format to use for intermediate results when rendering with the context.
     */
    static workingFormat: CoreImage.CIContextOption
    /**
     * An option controlling the quality of image downsampling operations performed by the context.
     */
    static highQualityDownsample: CoreImage.CIContextOption
    /**
     * An option for whether output rendering by the context produces alpha-premultiplied pixels.
     */
    static outputPremultiplied: CoreImage.CIContextOption
    /**
     * An option for whether the context caches the contents of any intermediate pixel buffers it uses during rendering.
     */
    static cacheIntermediates: CoreImage.CIContextOption
    /**
     * A key for enabling software renderer use.  If the associated 
 object  is 
, the software renderer is required. 
     */
    static useSoftwareRenderer: CoreImage.CIContextOption
    /**
     * A key for enabling low-priority GPU use.
     */
    static priorityRequestLow: CoreImage.CIContextOption
    static allowLowPower: CoreImage.CIContextOption
    static name: CoreImage.CIContextOption
}