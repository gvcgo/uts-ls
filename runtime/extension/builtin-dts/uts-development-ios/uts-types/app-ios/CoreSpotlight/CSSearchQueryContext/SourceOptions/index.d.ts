import * as Swift from 'Swift';
import * as CoreSpotlight from 'CoreSpotlight';

export namespace CSSearchQueryContext{
    /**
     * The query source options to allow or deny Mail messages in the search.
     */
    export class SourceOptions{
        /**
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.UInt);
        rawValue: Swift.UInt
        /**
         * The query allows Mail messages in the search.
         */
        static allowMail: CoreSpotlight.CSSearchQueryContext.SourceOptions
    }
}