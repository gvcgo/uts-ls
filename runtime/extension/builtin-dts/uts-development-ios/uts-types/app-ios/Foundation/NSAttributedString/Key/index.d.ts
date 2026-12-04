import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export namespace NSAttributedString{
    /**
     * Attributes that you can apply to text in an attributed string.
     */
    export class Key{
        /**
         * Creates an attributed string key with the specified raw value.
         * @paramLabel _
         */
        constructor(param1: Swift.String);
        /**
         * Creates an attributed string key with the specified raw value.
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.String);
        rawValue: Swift.String
        static inlinePresentationIntent: Foundation.NSAttributedString.Key
        static alternateDescription: Foundation.NSAttributedString.Key
        static imageURL: Foundation.NSAttributedString.Key
        static languageIdentifier: Foundation.NSAttributedString.Key
        /**
         * The position in a Markdown source string corresponding to some attributed text.
         */
        static markdownSourcePosition: Foundation.NSAttributedString.Key
        static replacementIndex: Foundation.NSAttributedString.Key
        static morphology: Foundation.NSAttributedString.Key
        static inflectionRule: Foundation.NSAttributedString.Key
        static inflectionAlternative: Foundation.NSAttributedString.Key
        static presentationIntentAttributeName: Foundation.NSAttributedString.Key
    }
}