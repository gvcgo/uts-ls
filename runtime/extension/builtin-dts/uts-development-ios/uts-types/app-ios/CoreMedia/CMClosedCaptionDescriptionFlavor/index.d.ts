import * as CoreFoundation from 'CoreFoundation';
import * as CoreMedia from 'CoreMedia';

/**
 * Types that represent closed caption format descriptions.
 */
export class CMClosedCaptionDescriptionFlavor{
    /**
     * Creates a closed caption description flavor.
     * @paramLabel _
     */
    constructor(param1: CoreFoundation.CFString);
    /**
     * Creates a closed caption description flavor.
     * @paramLabel rawValue
     */
    constructor(rawValue: CoreFoundation.CFString);
    rawValue: CoreFoundation.CFString
}