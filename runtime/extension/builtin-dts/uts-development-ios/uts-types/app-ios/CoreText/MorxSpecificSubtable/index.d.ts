import * as CoreText from 'CoreText';

export class MorxSpecificSubtable{
    /**
     * @paramLabel rearrangement
     */
    constructor(rearrangement: CoreText.MorxRearrangementSubtable);
    /**
     * @paramLabel contextual
     */
    constructor(contextual: CoreText.MorxContextualSubtable);
    /**
     * @paramLabel ligature
     */
    constructor(ligature: CoreText.MorxLigatureSubtable);
    /**
     * @paramLabel swash
     */
    constructor(swash: CoreText.MortSwashSubtable);
    /**
     * @paramLabel insertion
     */
    constructor(insertion: CoreText.MorxInsertionSubtable);
    constructor();
}