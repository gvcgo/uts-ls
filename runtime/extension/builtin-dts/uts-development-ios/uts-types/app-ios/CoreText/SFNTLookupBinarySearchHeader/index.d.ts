import * as Swift from 'Swift';
import * as CoreText from 'CoreText';

export class SFNTLookupBinarySearchHeader{
    constructor();
    /**
     * @paramLabel unitSize
     * @paramLabel nUnits
     * @paramLabel searchRange
     * @paramLabel entrySelector
     * @paramLabel rangeShift
     */
    constructor(unitSize: Swift.UInt16, nUnits: Swift.UInt16, searchRange: Swift.UInt16, entrySelector: Swift.UInt16, rangeShift: Swift.UInt16);
}