import * as CoreText from 'CoreText';

export class SFNTLookupSegmentHeader{
    constructor();
    /**
     * @paramLabel binSearch
     * @paramLabel segments
     */
    constructor(binSearch: CoreText.SFNTLookupBinarySearchHeader, segments: (CoreText.SFNTLookupSegment));
}