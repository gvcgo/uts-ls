import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

export namespace AttributedString{
    /**
     * Options that affect the handling of attributes.
     */
    export class FormattingOptions{
        /**
         * The raw value of the option set.
         */
        rawValue: Swift.UInt
        /**
         * Creates a formatting options instance from the given raw value.
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.UInt);
        /**
         * An option to add an attribute that marks replacements in localized strings.
         */
        static applyReplacementIndexAttribute: Foundation.AttributedString.FormattingOptions
    }
}