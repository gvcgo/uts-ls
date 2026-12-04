import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export namespace NSRegularExpression{
    /**
     * Set by the Block as the matching progresses, completes, or fails. Used by the method 
.
     */
    export class MatchingFlags{
        /**
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.UInt);
        rawValue: Swift.UInt
        /**
         * Set when the Block is called to report progress during a long-running match operation. 
         */
        static progress: Foundation.NSRegularExpression.MatchingFlags
        /**
         * Set when the Block is called after matching has completed. 
         */
        static completed: Foundation.NSRegularExpression.MatchingFlags
        /**
         * Set when the current match operation reached the end of the search range.
         */
        static hitEnd: Foundation.NSRegularExpression.MatchingFlags
        /**
         * Set when the current match depended on the location of the end of the search range.
         */
        static requiredEnd: Foundation.NSRegularExpression.MatchingFlags
        /**
         * Set when matching failed due to an internal error.
         */
        static internalError: Foundation.NSRegularExpression.MatchingFlags
    }
}