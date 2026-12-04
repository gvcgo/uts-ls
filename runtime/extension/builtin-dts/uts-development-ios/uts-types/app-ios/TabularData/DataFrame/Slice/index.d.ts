import * as Swift from 'Swift';
import * as TabularData from 'TabularData';

export namespace DataFrame{
    /**
     * A set of a data frame’s rows you create by using a method from a data frame instance
 
or another data frame slice.
     */
    export class Slice{
        /**
         * The underlying data frame.
         */
        base: TabularData.DataFrame
        /**
         * The entire slice as a collection of rows.
         */
        rows: TabularData.DataFrame.Rows
        /**
         * The entire slice as a collection of columns.
         */
        columns: TabularData.AnyColumnSlice[]
        /**
         * The number of rows and columns in the slice.
         */
        shape: [Swift.Int, Swift.Int]
        /**
         * @paramLabel on
         * @paramLabel _
         * @paramLabel _
         */
        filter<T>(on: Swift.String, param2: T, param3: (param0: (T))=> Swift.Bool): TabularData.DataFrame.Slice;
        /**
         * @paramLabel on
         * @paramLabel _
         */
        filter<T>(on: TabularData.ColumnID<T>, param2: (param0: (T))=> Swift.Bool): TabularData.DataFrame.Slice;
        /**
         * Returns a new slice that contains the initial elements of the original slice
 
up to and including the element at a position.
         * @paramLabel _
         */
        prefix(param1: Swift.Int): TabularData.DataFrame.Slice;
        /**
         * Returns a new slice that contains the initial elements of the original slice
 
up to and including the element at a position.
         * @paramLabel through
         */
        prefix(through: Swift.Int): TabularData.DataFrame.Slice;
        /**
         * Returns a new slice that contains the initial elements of the original slice
 
up to and including the element at a position.
         * @paramLabel upTo
         */
        prefix(upTo: Swift.Int): TabularData.DataFrame.Slice;
        /**
         * Returns a new slice that contains the final elements of the original slice
 
beginning with the element at a position.
         * @paramLabel _
         */
        suffix(param1: Swift.Int): TabularData.DataFrame.Slice;
        /**
         * Returns a new slice that contains the final elements of the original slice
 
beginning with the element at a position.
         * @paramLabel from
         */
        suffix(from: Swift.Int): TabularData.DataFrame.Slice;
        /**
         * Generates a data frame slice that includes the columns you select with a list of names.
         * @paramLabel columnNames
         */
        selecting<S>(columnNames: S): TabularData.DataFrame.Slice;
        /**
         * Generates a data frame slice that includes the columns you select with a list of names.
         * @paramLabel columnNames
         */
        selecting(columnNames: Swift.String[]): TabularData.DataFrame.Slice;
        /**
         * Hashes the essential components of the data frame slice by feeding them into a hasher.
         * @paramLabel into
         */
        hash(into: Swift.Hasher): void;
        /**
         * The hash value.
         */
        hashValue: Swift.Int
        /**
         * Generates a data frame that summarizes the columns you select by index.
         */
        summary(): TabularData.DataFrame;
        /**
         * Generates a data frame that summarizes the columns you select by index.
         * @paramLabel of
         */
        summary(of: Swift.String[]): TabularData.DataFrame;
        /**
         * Generates a data frame that summarizes the columns you select by index.
         * @paramLabel ofColumns
         */
        summary(ofColumns: Swift.Int[]): TabularData.DataFrame;
        /**
         * A text representation of the data frame slice.
         */
        description: Swift.String
        /**
         * A text representation of the data frame slice suitable for debugging.
         */
        debugDescription: Swift.String
        /**
         * A mirror that reflects the data frame slice.
         */
        customMirror: Swift.Mirror
        /**
         * Creates a grouping of rows that the method selects
 
by choosing unique units of time in a date column you select by column identifier.
         * @paramLabel by
         */
        grouped(by: Swift.String): TabularData.RowGroupingProtocol;
    }
}