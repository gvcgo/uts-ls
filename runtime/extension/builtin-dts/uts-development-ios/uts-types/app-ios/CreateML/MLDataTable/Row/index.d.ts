export * from "./Values"

import * as Swift from 'Swift';
import * as CreateML from 'CreateML';

export namespace MLDataTable{
    /**
     * A row of untyped values in a data table.
     */
    export class Row{
        keys: CreateML.MLDataTable.ColumnNames
        values: CreateML.MLDataTable.Row.Values
        /**
         * The number of elements in the collection.
         */
        count: Swift.Int
        /**
         * A Boolean value indicating whether the collection is empty.
         */
        isEmpty: Swift.Bool
        /**
         * The position of the first element in a nonempty collection.
         */
        startIndex: Swift.Int
        /**
         * The collection’s “past the end” position—that is, the position one
 
greater than the last valid subscript argument.
         */
        endIndex: Swift.Int
        /**
         * Returns the position immediately after the given index.
         * @paramLabel after
         */
        index(after: Swift.Int): Swift.Int;
        /**
         * Returns the position immediately after the given index.
         * @paramLabel forKey
         */
        index(forKey: Swift.String): Swift.Int;
        /**
         * A textual representation of this instance.
         */
        description: Swift.String
        /**
         * A textual representation of this instance, suitable for debugging.
         */
        debugDescription: Swift.String
        /**
         * A custom playground description for this instance.
         */
        playgroundDescription: any
    }
}