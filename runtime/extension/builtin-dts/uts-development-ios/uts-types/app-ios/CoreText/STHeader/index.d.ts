import * as Swift from 'Swift';
import * as CoreText from 'CoreText';

export class STHeader{
    constructor();
    /**
     * @paramLabel filler
     * @paramLabel nClasses
     * @paramLabel classTableOffset
     * @paramLabel stateArrayOffset
     * @paramLabel entryTableOffset
     */
    constructor(filler: Swift.UInt8, nClasses: Swift.UInt8, classTableOffset: Swift.UInt16, stateArrayOffset: Swift.UInt16, entryTableOffset: Swift.UInt16);
}