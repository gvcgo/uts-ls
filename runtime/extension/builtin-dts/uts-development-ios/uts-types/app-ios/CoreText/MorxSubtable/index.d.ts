import * as Swift from 'Swift';
import * as CoreText from 'CoreText';

export class MorxSubtable{
    constructor();
    /**
     * @paramLabel length
     * @paramLabel coverage
     * @paramLabel flags
     * @paramLabel u
     */
    constructor(length: Swift.UInt32, coverage: Swift.UInt32, flags: Swift.UInt32, u: CoreText.MorxSpecificSubtable);
}