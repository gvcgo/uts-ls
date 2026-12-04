import * as Swift from 'Swift';

export namespace UInt64{
    /**
     * A type that represents the words of this integer.
     */
    export class Words{
        /**
         * @paramLabel _
         */
        constructor(param1: Swift.UInt64);
        count: Swift.Int
        startIndex: Swift.Int
        endIndex: Swift.Int
        indices: Swift.Range<Swift.Int>
        /**
         * @paramLabel after
         */
        index(after: Swift.Int): Swift.Int;
        /**
         * @paramLabel before
         */
        index(before: Swift.Int): Swift.Int;
    }
}