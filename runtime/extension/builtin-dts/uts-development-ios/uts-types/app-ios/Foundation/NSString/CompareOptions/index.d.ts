import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export namespace NSString{
    /**
     * These values represent the options available to many of the string classes’ search and comparison methods.
     */
    export class CompareOptions{
        /**
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.UInt);
        rawValue: Swift.UInt
        /**
         * A case-insensitive search.
         */
        static caseInsensitive: Foundation.NSString.CompareOptions
        /**
         * Exact character-by-character equivalence.
         */
        static literal: Foundation.NSString.CompareOptions
        /**
         * Search from end of source string.
         */
        static backwards: Foundation.NSString.CompareOptions
        /**
         * Search is limited to start (or end, if 
) of source string.
         */
        static anchored: Foundation.NSString.CompareOptions
        /**
         * Numbers within strings are compared using numeric value, that is, 
 < 
 < 
. 
         */
        static numeric: Foundation.NSString.CompareOptions
        /**
         * Search ignores diacritic marks.
         */
        static diacriticInsensitive: Foundation.NSString.CompareOptions
        /**
         * Search ignores width differences in characters that have full-width and half-width forms, as occurs in East Asian character sets.
         */
        static widthInsensitive: Foundation.NSString.CompareOptions
        /**
         * Comparisons are forced to return either 
 or 
 if the strings are equivalent but not strictly equal.
         */
        static forcedOrdering: Foundation.NSString.CompareOptions
        /**
         * The search string is treated as an ICU-compatible regular expression. If set, no other options can apply except 
 and 
. You can use this option only with the 
… methods and 
.
         */
        static regularExpression: Foundation.NSString.CompareOptions
    }
}