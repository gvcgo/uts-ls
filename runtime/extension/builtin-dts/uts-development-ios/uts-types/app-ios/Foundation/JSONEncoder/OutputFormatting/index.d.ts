import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

export namespace JSONEncoder{
    /**
     * The output formatting options that determine the readability, size, and element order of an encoded JSON object.
     */
    export class OutputFormatting{
        /**
         * A raw value representing a set of output formatting options.
         */
        rawValue: Swift.UInt
        /**
         * Creates a set containing the elements of the given array literal.
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.UInt);
        /**
         * The output formatting option that uses ample white space and indentation to make output easy to read.
         */
        static prettyPrinted: Foundation.JSONEncoder.OutputFormatting
        /**
         * The output formatting option that sorts keys in lexicographic order.
         */
        static sortedKeys: Foundation.JSONEncoder.OutputFormatting
        /**
         * The output formatting option specifies that the output doesn’t prefix slash characters with escape characters.
         */
        static withoutEscapingSlashes: Foundation.JSONEncoder.OutputFormatting
    }
}