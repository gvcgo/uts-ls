import * as CoreText from 'CoreText';

export class SFNTLookupFormatSpecificHeader{
    /**
     * @paramLabel theArray
     */
    constructor(theArray: CoreText.SFNTLookupArrayHeader);
    /**
     * @paramLabel segment
     */
    constructor(segment: CoreText.SFNTLookupSegmentHeader);
    /**
     * @paramLabel single
     */
    constructor(single: CoreText.SFNTLookupSingleHeader);
    /**
     * @paramLabel trimmedArray
     */
    constructor(trimmedArray: CoreText.SFNTLookupTrimmedArrayHeader);
    /**
     * @paramLabel vector
     */
    constructor(vector: CoreText.SFNTLookupVectorHeader);
    constructor();
}