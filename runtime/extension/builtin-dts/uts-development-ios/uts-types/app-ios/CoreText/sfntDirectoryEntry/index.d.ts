import * as Swift from 'Swift';
import * as CoreText from 'CoreText';

export class sfntDirectoryEntry{
    constructor();
    /**
     * @paramLabel tableTag
     * @paramLabel checkSum
     * @paramLabel offset
     * @paramLabel length
     */
    constructor(tableTag: Swift.UInt32, checkSum: Swift.UInt32, offset: Swift.UInt32, length: Swift.UInt32);
}