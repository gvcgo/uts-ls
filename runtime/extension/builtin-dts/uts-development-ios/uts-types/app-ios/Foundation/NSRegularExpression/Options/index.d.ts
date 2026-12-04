import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export namespace NSRegularExpression{
    /**
     * These constants define the regular expression options. These constants are used by the property 
, 
, and 
.
     */
    export class Options{
        /**
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.UInt);
        rawValue: Swift.UInt
        /**
         * Match letters in the pattern independent of case.
         */
        static caseInsensitive: Foundation.NSRegularExpression.Options
        /**
         * Ignore whitespace and #-prefixed comments in the pattern.
         */
        static allowCommentsAndWhitespace: Foundation.NSRegularExpression.Options
        /**
         * Treat the entire pattern as a literal string.
         */
        static ignoreMetacharacters: Foundation.NSRegularExpression.Options
        /**
         * Allow 
 to match any character, including line separators.
         */
        static dotMatchesLineSeparators: Foundation.NSRegularExpression.Options
        /**
         * Allow 
 and 
 to match the start and end of lines.
         */
        static anchorsMatchLines: Foundation.NSRegularExpression.Options
        /**
         * Treat only 
 as a line separator (otherwise, all standard line separators are used).
         */
        static useUnixLineSeparators: Foundation.NSRegularExpression.Options
        /**
         * Use Unicode 
 to specify word boundaries (otherwise, traditional regular expression word boundaries are used).
         */
        static useUnicodeWordBoundaries: Foundation.NSRegularExpression.Options
    }
}