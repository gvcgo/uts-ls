import * as Swift from 'Swift';
import * as CoreText from 'CoreText';

export class KernTableHeader{
    constructor();
    /**
     * @paramLabel version
     * @paramLabel nTables
     * @paramLabel firstSubtable
     */
    constructor(version: Swift.Int32, nTables: Swift.Int32, firstSubtable: (Swift.UInt16));
}