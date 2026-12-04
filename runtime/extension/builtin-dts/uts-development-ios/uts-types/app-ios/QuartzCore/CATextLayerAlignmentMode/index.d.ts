import * as Swift from 'Swift';
import * as QuartzCore from 'QuartzCore';

export class CATextLayerAlignmentMode{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    /**
     * Use the natural alignment of the text’s script.
     */
    static natural: QuartzCore.CATextLayerAlignmentMode
    /**
     * Text is visually left aligned.
     */
    static left: QuartzCore.CATextLayerAlignmentMode
    /**
     * Text is visually right aligned.
     */
    static right: QuartzCore.CATextLayerAlignmentMode
    /**
     * Text is visually center aligned.
     */
    static center: QuartzCore.CATextLayerAlignmentMode
    /**
     * Text is justified.
     */
    static justified: QuartzCore.CATextLayerAlignmentMode
}