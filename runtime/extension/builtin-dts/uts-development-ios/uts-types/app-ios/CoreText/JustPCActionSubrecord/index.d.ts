import * as Swift from 'Swift';
import * as CoreText from 'CoreText';

export class JustPCActionSubrecord{
    constructor();
    /**
     * @paramLabel theClass
     * @paramLabel theType
     * @paramLabel length
     * @paramLabel data
     */
    constructor(theClass: Swift.UInt16, theType: Swift.UInt16, length: Swift.UInt32, data: Swift.UInt32);
}