import * as Swift from 'Swift';

export namespace DataFrame{
    /**
     * A collection of rows in a data frame.
     */
    export class Rows{
        startIndex: Swift.Int
        endIndex: Swift.Int
        count: Swift.Int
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