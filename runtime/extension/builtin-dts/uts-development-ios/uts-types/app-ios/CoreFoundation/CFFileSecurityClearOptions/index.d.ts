import * as Swift from 'Swift';
import * as CoreFoundation from 'CoreFoundation';

export class CFFileSecurityClearOptions{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt);
    rawValue: Swift.UInt
    static owner: CoreFoundation.CFFileSecurityClearOptions
    static group: CoreFoundation.CFFileSecurityClearOptions
    static mode: CoreFoundation.CFFileSecurityClearOptions
    static ownerUUID: CoreFoundation.CFFileSecurityClearOptions
    static groupUUID: CoreFoundation.CFFileSecurityClearOptions
    static accessControlList: CoreFoundation.CFFileSecurityClearOptions
}