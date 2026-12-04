import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export namespace JSONSerialization{
    /**
     * Options for writing JSON data.
     */
    export class WritingOptions{
        /**
         * Creates a set of JSON formatting options from an integer that represents those options.
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.UInt);
        rawValue: Swift.UInt
        /**
         * Specifies that the output uses white space and indentation to make the resulting data more readable.
         */
        static prettyPrinted: Foundation.JSONSerialization.WritingOptions
        /**
         * Specifies that the output sorts keys in lexicographic order.
         */
        static sortedKeys: Foundation.JSONSerialization.WritingOptions
        /**
         * Specifies that the parser should allow top-level objects that aren’t arrays or dictionaries.
         */
        static fragmentsAllowed: Foundation.JSONSerialization.WritingOptions
        /**
         * Specifies that the output doesn’t prefix slash characters with escape characters.
         */
        static withoutEscapingSlashes: Foundation.JSONSerialization.WritingOptions
    }
}