import * as Swift from 'Swift';
import * as TabularData from 'TabularData';

export namespace DataFrame{
    /**
     * A single row within a data frame.
     */
    export class Row{
        /**
         * The row’s underlying data frame.
         */
        base: TabularData.DataFrame
        /**
         * The row’s index in the underlying data frame.
         */
        index: Swift.Int
        /**
         * A text representation of the row.
         */
        description: Swift.String
        /**
         * A text representation of the row.
         * @paramLabel options
         */
        description(options: TabularData.FormattingOptions): Swift.String;
        /**
         * A text representation of the row suitable for debugging.
         */
        debugDescription: Swift.String
        /**
         * A mirror that reflects the row.
         */
        customMirror: Swift.Mirror
        /**
         * The index of the initial column in the row.
         */
        startIndex: Swift.Int
        /**
         * The index of the final column in the row.
         */
        endIndex: Swift.Int
        /**
         * Returns the first index where the specified value appears in the
 
collection.
         * @paramLabel after
         */
        index(after: Swift.Int): Swift.Int;
        /**
         * Returns the first index where the specified value appears in the
 
collection.
         * @paramLabel before
         */
        index(before: Swift.Int): Swift.Int;
        /**
         * The number of elements in the collection.
         */
        count: Swift.Int
        /**
         * Hashes the essential components of the row by feeding them into a hasher.
         * @paramLabel into
         */
        hash(into: Swift.Hasher): void;
        /**
         * The hash value.
         */
        hashValue: Swift.Int
    }
}