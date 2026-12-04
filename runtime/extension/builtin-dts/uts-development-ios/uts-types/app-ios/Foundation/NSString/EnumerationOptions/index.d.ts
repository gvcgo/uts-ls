import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export namespace NSString{
    /**
     * Constants to specify kinds of substrings and styles of enumeration.
     */
    export class EnumerationOptions{
        /**
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.UInt);
        rawValue: Swift.UInt
        static byLines: Foundation.NSString.EnumerationOptions
        static byParagraphs: Foundation.NSString.EnumerationOptions
        static byComposedCharacterSequences: Foundation.NSString.EnumerationOptions
        static byWords: Foundation.NSString.EnumerationOptions
        static bySentences: Foundation.NSString.EnumerationOptions
        static byCaretPositions: Foundation.NSString.EnumerationOptions
        static byDeletionClusters: Foundation.NSString.EnumerationOptions
        static reverse: Foundation.NSString.EnumerationOptions
        static substringNotRequired: Foundation.NSString.EnumerationOptions
        static localized: Foundation.NSString.EnumerationOptions
    }
}