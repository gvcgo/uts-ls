import * as Swift from 'Swift';
import * as CoreFoundation from 'CoreFoundation';

export class CFURLBookmarkCreationOptions{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt);
    rawValue: Swift.UInt
    static minimalBookmarkMask: CoreFoundation.CFURLBookmarkCreationOptions
    static suitableForBookmarkFile: CoreFoundation.CFURLBookmarkCreationOptions
    static withoutImplicitSecurityScope: CoreFoundation.CFURLBookmarkCreationOptions
}