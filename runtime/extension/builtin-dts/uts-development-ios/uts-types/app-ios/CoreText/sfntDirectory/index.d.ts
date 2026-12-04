import * as Swift from 'Swift';
import * as CoreText from 'CoreText';

export class sfntDirectory{
    constructor();
    /**
     * @paramLabel format
     * @paramLabel numOffsets
     * @paramLabel searchRange
     * @paramLabel entrySelector
     * @paramLabel rangeShift
     * @paramLabel table
     */
    constructor(format: Swift.UInt32, numOffsets: Swift.UInt16, searchRange: Swift.UInt16, entrySelector: Swift.UInt16, rangeShift: Swift.UInt16, table: (CoreText.sfntDirectoryEntry));
}