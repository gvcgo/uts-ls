import * as Swift from 'Swift';
import * as CoreFoundation from 'CoreFoundation';

export class CFStringTokenizerTokenType{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt);
    rawValue: Swift.UInt
    static normal: CoreFoundation.CFStringTokenizerTokenType
    static hasSubTokensMask: CoreFoundation.CFStringTokenizerTokenType
    static hasDerivedSubTokensMask: CoreFoundation.CFStringTokenizerTokenType
    static hasHasNumbersMask: CoreFoundation.CFStringTokenizerTokenType
    static hasNonLettersMask: CoreFoundation.CFStringTokenizerTokenType
    static isCJWordMask: CoreFoundation.CFStringTokenizerTokenType
}