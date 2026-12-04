import * as CoreFoundation from 'CoreFoundation';
import * as CoreMedia from 'CoreMedia';

/**
 * Types that represent time code format descriptions.
 */
export class CMTimeCodeDescriptionFlavor{
    /**
     * Creates a time code description flavor.
     * @paramLabel _
     */
    constructor(param1: CoreFoundation.CFString);
    /**
     * Creates a time code description flavor.
     * @paramLabel rawValue
     */
    constructor(rawValue: CoreFoundation.CFString);
    rawValue: CoreFoundation.CFString
}