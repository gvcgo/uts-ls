import * as Swift from 'Swift';
import * as CoreText from 'CoreText';

export class PropTable{
    constructor();
    /**
     * @paramLabel version
     * @paramLabel format
     * @paramLabel defaultProps
     * @paramLabel lookup
     */
    constructor(version: Swift.Int32, format: Swift.UInt16, defaultProps: Swift.UInt16, lookup: CoreText.SFNTLookupTable);
}