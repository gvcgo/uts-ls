import * as ObjectiveC from 'ObjectiveC';
import * as CoreFoundation from 'CoreFoundation';
import * as CoreImage from 'CoreImage';

/**
 * An object that retrieves pixel samples for processing by a filter kernel.
 */
export class CISampler extends ObjectiveC.NSObject{
    /**
     * Initializes the sampler with an image object using options specified in a dictionary.
     * @paramLabel image
     */
    constructor(image: CoreImage.CIImage);
    /**
     * Initializes the sampler with an image object using options specified in a dictionary.
     * @paramLabel image
     * @paramLabel options
     */
    constructor(image: CoreImage.CIImage, options: );
    /**
     * The domain of definition (DOD) of the sampler
     */
    definition: CoreImage.CIFilterShape
    /**
     * The rectangle that specifies the extent of the sampler
     */
    extent: CoreFoundation.CGRect
    /**
     * Initializes the sampler with an image object using options specified in a dictionary.
     */
    constructor();
}