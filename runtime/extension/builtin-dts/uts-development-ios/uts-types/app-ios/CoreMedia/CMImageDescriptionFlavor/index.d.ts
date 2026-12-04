import * as CoreFoundation from 'CoreFoundation';
import * as CoreMedia from 'CoreMedia';

/**
 * Types that represent image format descriptions.
 */
export class CMImageDescriptionFlavor{
    /**
     * Creates an image description flavor.
     * @paramLabel _
     */
    constructor(param1: CoreFoundation.CFString);
    /**
     * Creates an image description flavor.
     * @paramLabel rawValue
     */
    constructor(rawValue: CoreFoundation.CFString);
    rawValue: CoreFoundation.CFString
    /**
     * An image description that selects the QuickTime format. 
     */
    static quickTimeMovie: CoreMedia.CMImageDescriptionFlavor
    static isoFamily: CoreMedia.CMImageDescriptionFlavor
    /**
     * An image description that selects the 3GP family sample format. 
     */
    static mobile3GPFamily: CoreMedia.CMImageDescriptionFlavor
    static isoFamilyWithAppleExtensions: CoreMedia.CMImageDescriptionFlavor
}