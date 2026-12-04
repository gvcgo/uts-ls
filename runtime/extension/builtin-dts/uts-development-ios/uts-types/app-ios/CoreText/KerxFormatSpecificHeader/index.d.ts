import * as CoreText from 'CoreText';

export class KerxFormatSpecificHeader{
    /**
     * @paramLabel orderedList
     */
    constructor(orderedList: CoreText.KerxOrderedListHeader);
    /**
     * @paramLabel stateTable
     */
    constructor(stateTable: CoreText.KerxStateHeader);
    /**
     * @paramLabel simpleArray
     */
    constructor(simpleArray: CoreText.KerxSimpleArrayHeader);
    /**
     * @paramLabel indexArray
     */
    constructor(indexArray: CoreText.KerxIndexArrayHeader);
    /**
     * @paramLabel controlPoint
     */
    constructor(controlPoint: CoreText.KerxControlPointHeader);
    constructor();
}