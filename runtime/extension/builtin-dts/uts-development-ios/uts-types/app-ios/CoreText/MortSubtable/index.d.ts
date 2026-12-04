import * as Swift from 'Swift';
import * as CoreText from 'CoreText';

export class MortSubtable{
    constructor();
    /**
     * @paramLabel length
     * @paramLabel coverage
     * @paramLabel flags
     * @paramLabel u
     */
    constructor(length: Swift.UInt16, coverage: Swift.UInt16, flags: Swift.UInt32, u: CoreText.MortSpecificSubtable);
}