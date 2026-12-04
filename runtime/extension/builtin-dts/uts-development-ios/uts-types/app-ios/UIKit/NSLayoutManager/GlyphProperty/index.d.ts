import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

export namespace NSLayoutManager{
    /**
     * Glyph properties.
     */
    export class GlyphProperty{
        /**
         * Creates a new instance with the specified raw value.
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.Int);
        rawValue: Swift.Int
        /**
         * The null glyph, which the layout manager ignores.
         */
        static null: UIKit.NSLayoutManager.GlyphProperty
        /**
         * A glyph representing a control character.
         */
        static controlCharacter: UIKit.NSLayoutManager.GlyphProperty
        /**
         * A glyph with a changeable width, such as a white space character.
         */
        static elastic: UIKit.NSLayoutManager.GlyphProperty
        /**
         * A glyph that combines several properties. 
         */
        static nonBaseCharacter: UIKit.NSLayoutManager.GlyphProperty
    }
}