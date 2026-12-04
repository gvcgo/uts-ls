import * as CoreFoundation from 'CoreFoundation';

export class CFStreamPropertyKey{
    /**
     * @paramLabel _
     */
    constructor(param1: CoreFoundation.CFString);
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: CoreFoundation.CFString);
    rawValue: CoreFoundation.CFString
    static dataWritten: CoreFoundation.CFStreamPropertyKey
    static appendToFile: CoreFoundation.CFStreamPropertyKey
    static fileCurrentOffset: CoreFoundation.CFStreamPropertyKey
    static socketNativeHandle: CoreFoundation.CFStreamPropertyKey
    static socketRemoteHostName: CoreFoundation.CFStreamPropertyKey
    static socketRemotePortNumber: CoreFoundation.CFStreamPropertyKey
}