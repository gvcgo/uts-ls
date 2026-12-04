import * as Swift from 'Swift';
import * as QuartzCore from 'QuartzCore';

export class CATextLayerTruncationMode{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    /**
     * If the 
 property is 
, the text is wrapped to the receiver’s bounds, otherwise the text is clipped to the receiver’s bounds.
     */
    static none: QuartzCore.CATextLayerTruncationMode
    /**
     * Each line is displayed so that the end fits in the container and the missing text is indicated by some kind of ellipsis glyph.
     */
    static start: QuartzCore.CATextLayerTruncationMode
    /**
     * Each line is displayed so that the beginning fits in the container and the missing text is indicated by some kind of ellipsis glyph.
     */
    static end: QuartzCore.CATextLayerTruncationMode
    /**
     * Each line is displayed so that the beginning and end fit in the container and the missing text is indicated by some kind of ellipsis glyph in the middle.
     */
    static middle: QuartzCore.CATextLayerTruncationMode
}