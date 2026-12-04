import * as Swift from 'Swift';
import * as CoreFoundation from 'CoreFoundation';

export class CFSocketCallBackType{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt);
    rawValue: Swift.UInt
    static readCallBack: CoreFoundation.CFSocketCallBackType
    static acceptCallBack: CoreFoundation.CFSocketCallBackType
    static dataCallBack: CoreFoundation.CFSocketCallBackType
    static connectCallBack: CoreFoundation.CFSocketCallBackType
    static writeCallBack: CoreFoundation.CFSocketCallBackType
}