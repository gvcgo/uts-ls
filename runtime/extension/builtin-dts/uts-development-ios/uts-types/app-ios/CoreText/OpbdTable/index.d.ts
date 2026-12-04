import * as Swift from 'Swift';
import * as CoreText from 'CoreText';

export class OpbdTable{
    constructor();
    /**
     * @paramLabel version
     * @paramLabel format
     * @paramLabel lookupTable
     */
    constructor(version: Swift.Int32, format: Swift.UInt16, lookupTable: CoreText.SFNTLookupTable);
}