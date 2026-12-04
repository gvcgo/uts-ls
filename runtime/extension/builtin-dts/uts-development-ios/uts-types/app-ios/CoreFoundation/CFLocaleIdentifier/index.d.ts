import * as CoreFoundation from 'CoreFoundation';

export class CFLocaleIdentifier{
    /**
     * @paramLabel _
     */
    constructor(param1: CoreFoundation.CFString);
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: CoreFoundation.CFString);
    rawValue: CoreFoundation.CFString
}