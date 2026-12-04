import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export namespace NSComparisonPredicate{
    /**
     * Constants that describe the possible types of string comparison for comparison predicates.
     */
    export class Options{
        /**
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.UInt);
        rawValue: Swift.UInt
        /**
         * A case-insensitive predicate.
         */
        static caseInsensitive: Foundation.NSComparisonPredicate.Options
        /**
         * A diacritic-insensitive predicate.
         */
        static diacriticInsensitive: Foundation.NSComparisonPredicate.Options
        /**
         * A predicate that indicates you’ve preprocessed the strings to compare.
         */
        static normalized: Foundation.NSComparisonPredicate.Options
    }
}