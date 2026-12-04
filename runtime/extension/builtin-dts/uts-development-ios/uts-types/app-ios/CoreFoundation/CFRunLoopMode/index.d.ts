import * as CoreFoundation from 'CoreFoundation';

export class CFRunLoopMode{
    /**
     * @paramLabel _
     */
    constructor(param1: CoreFoundation.CFString);
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: CoreFoundation.CFString);
    rawValue: CoreFoundation.CFString
    static defaultMode: CoreFoundation.CFRunLoopMode
    static commonModes: CoreFoundation.CFRunLoopMode
}