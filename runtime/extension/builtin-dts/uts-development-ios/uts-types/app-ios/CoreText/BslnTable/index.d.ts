import * as Swift from 'Swift';
import * as CoreText from 'CoreText';

export class BslnTable{
    constructor();
    /**
     * @paramLabel version
     * @paramLabel format
     * @paramLabel defaultBaseline
     * @paramLabel parts
     */
    constructor(version: Swift.Int32, format: Swift.UInt16, defaultBaseline: Swift.UInt16, parts: CoreText.BslnFormatUnion);
}