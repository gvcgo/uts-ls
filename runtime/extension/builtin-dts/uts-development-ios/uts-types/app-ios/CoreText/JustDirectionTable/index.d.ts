import * as Swift from 'Swift';
import * as CoreText from 'CoreText';

export class JustDirectionTable{
    constructor();
    /**
     * @paramLabel justClass
     * @paramLabel widthDeltaClusters
     * @paramLabel postcomp
     * @paramLabel lookup
     */
    constructor(justClass: Swift.UInt16, widthDeltaClusters: Swift.UInt16, postcomp: Swift.UInt16, lookup: CoreText.SFNTLookupTable);
}