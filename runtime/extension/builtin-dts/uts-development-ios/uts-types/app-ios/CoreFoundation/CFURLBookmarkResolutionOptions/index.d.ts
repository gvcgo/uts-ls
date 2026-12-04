import * as Swift from 'Swift';
import * as CoreFoundation from 'CoreFoundation';

export class CFURLBookmarkResolutionOptions{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt);
    rawValue: Swift.UInt
    static cfurlBookmarkResolutionWithoutUIMask: CoreFoundation.CFURLBookmarkResolutionOptions
    static cfurlBookmarkResolutionWithoutMountingMask: CoreFoundation.CFURLBookmarkResolutionOptions
    static cfurlBookmarkResolutionWithoutImplicitStartAccessing: CoreFoundation.CFURLBookmarkResolutionOptions
    static cfBookmarkResolutionWithoutUIMask: CoreFoundation.CFURLBookmarkResolutionOptions
    static cfBookmarkResolutionWithoutMountingMask: CoreFoundation.CFURLBookmarkResolutionOptions
}