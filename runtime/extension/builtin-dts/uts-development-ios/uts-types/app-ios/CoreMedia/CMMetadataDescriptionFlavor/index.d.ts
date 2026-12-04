import * as CoreFoundation from 'CoreFoundation';
import * as CoreMedia from 'CoreMedia';

/**
 * Types that represent metadata format descriptions.
 */
export class CMMetadataDescriptionFlavor{
    /**
     * Creates a metadata description flavor.
     * @paramLabel _
     */
    constructor(param1: CoreFoundation.CFString);
    /**
     * Creates a metadata description flavor.
     * @paramLabel rawValue
     */
    constructor(rawValue: CoreFoundation.CFString);
    rawValue: CoreFoundation.CFString
}