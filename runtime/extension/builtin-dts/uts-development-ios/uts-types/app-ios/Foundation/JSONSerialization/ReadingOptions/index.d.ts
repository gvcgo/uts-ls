import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export namespace JSONSerialization{
    /**
     * Options used when creating Foundation objects from JSON data.
     */
    export class ReadingOptions{
        /**
         * Creates a set of JSON formatting options from an integer that represents those options.
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.UInt);
        rawValue: Swift.UInt
        /**
         * Specifies that arrays and dictionaries in the returned object are mutable.
         */
        static mutableContainers: Foundation.JSONSerialization.ReadingOptions
        /**
         * Specifies that leaf strings in the JSON object graph are mutable.
         */
        static mutableLeaves: Foundation.JSONSerialization.ReadingOptions
        /**
         * Specifies that the parser allows top-level objects that aren’t arrays or dictionaries.
         */
        static fragmentsAllowed: Foundation.JSONSerialization.ReadingOptions
        /**
         * Specifies that reading serialized JSON data supports the JSON5 syntax.
         */
        static json5Allowed: Foundation.JSONSerialization.ReadingOptions
        /**
         * Specifies that the parser assumes the top level of the JSON data is a dictionary, even if it doesn’t begin and end with curly braces.
         */
        static topLevelDictionaryAssumed: Foundation.JSONSerialization.ReadingOptions
        /**
         * A deprecated option that specifies that the parser should allow top-level objects that aren’t arrays or dictionaries.
         */
        static allowFragments: Foundation.JSONSerialization.ReadingOptions
    }
}