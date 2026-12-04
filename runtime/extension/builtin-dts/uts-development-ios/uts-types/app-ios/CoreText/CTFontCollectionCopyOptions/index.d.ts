import * as Swift from 'Swift';
import * as CoreText from 'CoreText';

/**
 * Option bits for use with CTFontCollectionCopyFontAttribute(s). 
 */
export class CTFontCollectionCopyOptions{
    /**
     * Creates a copy options structure with the specified raw value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt32);
    rawValue: Swift.UInt32
    /**
     * Passing this option indicates that duplicate values should be removed from the results.
     */
    static unique: CoreText.CTFontCollectionCopyOptions
    /**
     * Passing this option indicates that the return values should be sorted in standard UI order, suitable for display to the user. This is the same sorting behavior used by 
 and Font Book.
     */
    static standardSort: CoreText.CTFontCollectionCopyOptions
}