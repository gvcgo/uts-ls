import * as Swift from 'Swift';
import * as CoreFoundation from 'CoreFoundation';

export class CFStringCompareFlags{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt);
    rawValue: Swift.UInt
    static compareCaseInsensitive: CoreFoundation.CFStringCompareFlags
    static compareBackwards: CoreFoundation.CFStringCompareFlags
    static compareAnchored: CoreFoundation.CFStringCompareFlags
    static compareNonliteral: CoreFoundation.CFStringCompareFlags
    static compareLocalized: CoreFoundation.CFStringCompareFlags
    static compareNumerically: CoreFoundation.CFStringCompareFlags
    static compareDiacriticInsensitive: CoreFoundation.CFStringCompareFlags
    static compareWidthInsensitive: CoreFoundation.CFStringCompareFlags
    static compareForcedOrdering: CoreFoundation.CFStringCompareFlags
}