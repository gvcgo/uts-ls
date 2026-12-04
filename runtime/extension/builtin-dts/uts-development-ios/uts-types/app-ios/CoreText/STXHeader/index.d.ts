import * as Swift from 'Swift';
import * as CoreText from 'CoreText';

export class STXHeader{
    constructor();
    /**
     * @paramLabel nClasses
     * @paramLabel classTableOffset
     * @paramLabel stateArrayOffset
     * @paramLabel entryTableOffset
     */
    constructor(nClasses: Swift.UInt32, classTableOffset: Swift.UInt32, stateArrayOffset: Swift.UInt32, entryTableOffset: Swift.UInt32);
}