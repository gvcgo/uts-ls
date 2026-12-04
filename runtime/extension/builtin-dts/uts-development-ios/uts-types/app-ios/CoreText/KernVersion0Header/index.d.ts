import * as Swift from 'Swift';
import * as CoreText from 'CoreText';

export class KernVersion0Header{
    constructor();
    /**
     * @paramLabel version
     * @paramLabel nTables
     * @paramLabel firstSubtable
     */
    constructor(version: Swift.UInt16, nTables: Swift.UInt16, firstSubtable: (Swift.UInt16));
}