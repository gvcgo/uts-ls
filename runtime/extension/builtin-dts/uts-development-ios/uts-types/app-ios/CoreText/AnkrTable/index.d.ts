import * as Swift from 'Swift';
import * as CoreText from 'CoreText';

export class AnkrTable{
    constructor();
    /**
     * @paramLabel version
     * @paramLabel flags
     * @paramLabel lookupTableOffset
     * @paramLabel anchorPointTableOffset
     */
    constructor(version: Swift.UInt16, flags: Swift.UInt16, lookupTableOffset: Swift.UInt32, anchorPointTableOffset: Swift.UInt32);
}