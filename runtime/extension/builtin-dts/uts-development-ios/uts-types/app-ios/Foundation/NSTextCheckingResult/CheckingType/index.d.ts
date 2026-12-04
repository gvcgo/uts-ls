import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export namespace NSTextCheckingResult{
    /**
     * These constants specify the type of checking the methods should do. They are returned by 
.
     */
    export class CheckingType{
        /**
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.UInt64);
        rawValue: Swift.UInt64
        /**
         * Attempts to identify the language
         */
        static orthography: Foundation.NSTextCheckingResult.CheckingType
        /**
         * Checks spelling.
         */
        static spelling: Foundation.NSTextCheckingResult.CheckingType
        /**
         * Checks grammar.
         */
        static grammar: Foundation.NSTextCheckingResult.CheckingType
        /**
         * Attempts to locate dates.
         */
        static date: Foundation.NSTextCheckingResult.CheckingType
        /**
         * Attempts to locate addresses.
         */
        static address: Foundation.NSTextCheckingResult.CheckingType
        /**
         * Attempts to locate URL links.
         */
        static link: Foundation.NSTextCheckingResult.CheckingType
        /**
         * Replaces quotes with smart quotes.
         */
        static quote: Foundation.NSTextCheckingResult.CheckingType
        /**
         * Replaces dashes with em-dashes.
         */
        static dash: Foundation.NSTextCheckingResult.CheckingType
        /**
         * Replaces characters such as (c) with the appropriate symbol (in this case ©).
         */
        static replacement: Foundation.NSTextCheckingResult.CheckingType
        /**
         * Performs autocorrection on misspelled words.
         */
        static correction: Foundation.NSTextCheckingResult.CheckingType
        /**
         * Matches a regular expression.
         */
        static regularExpression: Foundation.NSTextCheckingResult.CheckingType
        /**
         * Matches a phone number.
         */
        static phoneNumber: Foundation.NSTextCheckingResult.CheckingType
        /**
         * Matches a transit information, for example, flight information.
         */
        static transitInformation: Foundation.NSTextCheckingResult.CheckingType
        static allSystemTypes: Foundation.NSTextCheckingResult.CheckingType
        static allCustomTypes: Foundation.NSTextCheckingResult.CheckingType
        static allTypes: Foundation.NSTextCheckingResult.CheckingType
    }
}