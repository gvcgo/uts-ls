import * as CoreText from 'CoreText';

export class MortSpecificSubtable{
    /**
     * @paramLabel rearrangement
     */
    constructor(rearrangement: CoreText.MortRearrangementSubtable);
    /**
     * @paramLabel contextual
     */
    constructor(contextual: CoreText.MortContextualSubtable);
    /**
     * @paramLabel ligature
     */
    constructor(ligature: CoreText.MortLigatureSubtable);
    /**
     * @paramLabel swash
     */
    constructor(swash: CoreText.MortSwashSubtable);
    /**
     * @paramLabel insertion
     */
    constructor(insertion: CoreText.MortInsertionSubtable);
    constructor();
}