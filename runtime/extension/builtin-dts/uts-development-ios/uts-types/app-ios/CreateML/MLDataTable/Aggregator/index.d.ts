export * from "./Operations"

import * as Swift from 'Swift';
import * as CreateML from 'CreateML';

export namespace MLDataTable{
    /**
     * A collection of column operations you can use with a data table’s
 
 method.
     */
    export class Aggregator{
        /**
         * An array of operations to perform on a column.
         */
        operations: CreateML.MLDataTable.Aggregator.Operations[]
        /**
         * The name of the column on which the aggregator performs operations
 
on.
         */
        columnName: Swift.String
        /**
         * Creates an aggregator with the given operations to perform on the
 
given column.
         * @paramLabel operations
         * @paramLabel of
         */
        constructor(operations: CreateML.MLDataTable.Aggregator.Operations[], of: Swift.String);
    }
}