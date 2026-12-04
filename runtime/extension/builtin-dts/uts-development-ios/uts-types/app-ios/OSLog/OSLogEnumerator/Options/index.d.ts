import * as Swift from 'Swift';
import * as OSLog from 'OSLog';

export namespace OSLogEnumerator{
    /**
     * Option to control the direction of the iteration.
     */
    export class Options{
        /**
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.UInt);
        rawValue: Swift.UInt
        /**
         * Tells the framework to iterate backwards.
         */
        static reverse: OSLog.OSLogEnumerator.Options
    }
}