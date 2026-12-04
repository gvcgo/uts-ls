import * as CoreText from 'CoreText';

export class KernFormatSpecificHeader{
    /**
     * @paramLabel orderedList
     */
    constructor(orderedList: CoreText.KernOrderedListHeader);
    /**
     * @paramLabel stateTable
     */
    constructor(stateTable: CoreText.KernStateHeader);
    /**
     * @paramLabel simpleArray
     */
    constructor(simpleArray: CoreText.KernSimpleArrayHeader);
    /**
     * @paramLabel indexArray
     */
    constructor(indexArray: CoreText.KernIndexArrayHeader);
    constructor();
}