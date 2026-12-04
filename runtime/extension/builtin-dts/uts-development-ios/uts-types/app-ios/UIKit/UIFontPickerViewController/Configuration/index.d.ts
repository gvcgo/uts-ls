import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';
import * as Swift from 'Swift';

export namespace UIFontPickerViewController{
    /**
     * The filters and display settings a font picker view controller uses to set up a font picker.
     */
    export class Configuration extends ObjectiveC.NSObject{
        /**
         * A Boolean value that determines whether the font picker should allow the user to select from font faces, or just font families.
         */
        includeFaces: Swift.Bool
        /**
         * A Boolean value that determines whether to use the system font for all font names in the font picker.
         */
        displayUsingSystemFont: Swift.Bool
        /**
         * A predicate to filter fonts based on their traits, like bold, italic, or monospace.
         */
        filteredTraits: UIKit.UIFontDescriptor.SymbolicTraits
        /**
         * A predicate to filter fonts based on the languages they support.
         */
        filteredLanguagesPredicate: Foundation.NSPredicate
        /**
         * Creates a font picker filter based on language support.
         * @paramLabel forFilteredLanguages
         */
        static filterPredicate(forFilteredLanguages: Swift.String[]): Foundation.NSPredicate;
        constructor();
    }
}