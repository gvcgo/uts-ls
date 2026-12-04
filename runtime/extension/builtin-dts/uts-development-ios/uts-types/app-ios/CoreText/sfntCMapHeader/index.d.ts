import * as Swift from 'Swift';
import * as CoreText from 'CoreText';

export class sfntCMapHeader{
    constructor();
    /**
     * @paramLabel version
     * @paramLabel numTables
     * @paramLabel encoding
     */
    constructor(version: Swift.UInt16, numTables: Swift.UInt16, encoding: (CoreText.sfntCMapEncoding));
}