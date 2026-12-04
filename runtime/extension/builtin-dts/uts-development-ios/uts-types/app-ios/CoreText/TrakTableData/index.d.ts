import * as Swift from 'Swift';
import * as CoreText from 'CoreText';

export class TrakTableData{
    constructor();
    /**
     * @paramLabel nTracks
     * @paramLabel nSizes
     * @paramLabel sizeTableOffset
     * @paramLabel trakTable
     */
    constructor(nTracks: Swift.UInt16, nSizes: Swift.UInt16, sizeTableOffset: Swift.UInt32, trakTable: (CoreText.TrakTableEntry));
}