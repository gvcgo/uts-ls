export * from "./Rows"
export * from "./Row"
export * from "./Slice"

import * as Combine from 'Combine';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as TabularData from 'TabularData';

/**
 * A collection that arranges data in rows and columns.
 */
export class DataFrame{
    /**
     * The entire data frame as a collection of columns.
     */
    columns: TabularData.AnyColumn[]
    /**
     * The entire data frame as a collection of rows.
     */
    rows: TabularData.DataFrame.Rows
    /**
     * The number of rows and columns in the data frame.
     */
    shape: [Swift.Int, Swift.Int]
    /**
     * Creates a new data frame with a slice of rows from another data frame.
     */
    constructor();
    /**
     * Creates a new data frame with a slice of rows from another data frame.
     * @paramLabel columns
     */
    constructor<S>(columns: S);
    /**
     * Creates a new data frame with a slice of rows from another data frame.
     * @paramLabel _
     */
    constructor(param1: TabularData.DataFrame.Slice);
    /**
     * Returns the index of a column.
     * @paramLabel _
     */
    indexOfColumn(param1: Swift.String): Swift.Int;
    /**
     * Returns a Boolean value indicating whether the data frame contains a column.
     * @paramLabel _
     */
    containsColumn<T>(param1: TabularData.ColumnID<T>): Swift.Bool;
    /**
     * Returns a Boolean value indicating whether the data frame contains a column.
     * @paramLabel _
     * @paramLabel _
     */
    containsColumn<T>(param1: Swift.String, param2: T): Swift.Bool;
    /**
     * Returns a Boolean value indicating whether the data frame contains a column.
     * @paramLabel _
     */
    containsColumn(param1: Swift.String): Swift.Bool;
    /**
     * Returns the column names for an alias.
     * @paramLabel forAlias
     */
    columnNames(forAlias: Swift.String): Swift.String[];
    /**
     * Adds an alternative name for a column.
     * @paramLabel _
     * @paramLabel forColumn
     */
    addAlias(param1: Swift.String, forColumn: Swift.String): void;
    /**
     * Removes an alternative name for a column.
     * @paramLabel _
     */
    removeAlias(param1: Swift.String): void;
    /**
     * Adds the rows of a slice from a data frame.
     * @paramLabel column
     */
    append<T>(column: TabularData.Column<T>): void;
    /**
     * Adds the rows of a slice from a data frame.
     * @paramLabel column
     */
    append(column: TabularData.AnyColumn): void;
    /**
     * Adds a row of values at a position in the data frame.
     * @paramLabel column
     * @paramLabel at
     */
    insert<T>(column: TabularData.Column<T>, at: Swift.Int): void;
    /**
     * Adds a row of values at a position in the data frame.
     * @paramLabel column
     * @paramLabel at
     */
    insert(column: TabularData.AnyColumn, at: Swift.Int): void;
    /**
     * Renames a column in the data frame.
     * @paramLabel _
     * @paramLabel to
     */
    renameColumn(param1: Swift.String, to: Swift.String): void;
    /**
     * Replaces a column in the data frame, by name, with a type-erased column.
     * @paramLabel _
     * @paramLabel with
     */
    replaceColumn(param1: Swift.String, _with: TabularData.AnyColumn): void;
    /**
     * Replaces a column in the data frame, by name, with a type-erased column.
     * @paramLabel _
     * @paramLabel with
     */
    replaceColumn<T>(param1: TabularData.ColumnID<T>, _with: TabularData.AnyColumn): void;
    /**
     * Replaces a column in the data frame, by name, with a type-erased column.
     * @paramLabel _
     * @paramLabel with
     */
    replaceColumn<T>(param1: Swift.String, _with: TabularData.Column<T>): void;
    /**
     * Replaces a column in the data frame, by name, with a type-erased column.
     * @paramLabel _
     * @paramLabel with
     */
    replaceColumn<T, U>(param1: TabularData.ColumnID<T>, _with: TabularData.Column<U>): void;
    /**
     * Removes a column you select by its name from the data frame.
     * @paramLabel _
     */
    removeColumn<T>(param1: TabularData.ColumnID<T>): TabularData.Column<T>;
    /**
     * Removes a column you select by its name from the data frame.
     * @paramLabel _
     */
    removeColumn(param1: Swift.String): TabularData.AnyColumn;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    transformColumn<From, To>(param1: TabularData.ColumnID<From>, param2: (param0: (From))=> To): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    transformColumn<From, To>(param1: TabularData.ColumnID<From>, param2: (param0: (From))=> To): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    transformColumn<From, To>(param1: Swift.String, param2: (param0: (From))=> To): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    transformColumn<From, To>(param1: Swift.String, param2: (param0: (From))=> To): void;
    /**
     * Adds the rows of a slice from a data frame.
     * @paramLabel row
     */
    append(row: TabularData.DataFrame.Row): void;
    /**
     * Adds the rows of a slice from a data frame.
     * @paramLabel row
     */
    append(row: any[]): void;
    /**
     * Adds the rows of a slice from a data frame.
     * @paramLabel valuesByColumn
     */
    append(valuesByColumn: ): void;
    /**
     * Adds an empty row to the data frame.
     */
    appendEmptyRow(): void;
    /**
     * Adds a row of values at a position in the data frame.
     * @paramLabel row
     * @paramLabel at
     */
    insert(row: TabularData.DataFrame.Row, at: Swift.Int): void;
    /**
     * Removes a row from the data frame.
     * @paramLabel at
     */
    removeRow(at: Swift.Int): void;
    /**
     * Returns a slice that contains the initial rows up to a maximum length.
     * @paramLabel _
     */
    prefix(param1: Swift.Int): TabularData.DataFrame.Slice;
    /**
     * Returns a slice that contains the final rows up to a maximum length.
     * @paramLabel _
     */
    suffix(param1: Swift.Int): TabularData.DataFrame.Slice;
    /**
     * Adds the rows of a slice from a data frame.
     * @paramLabel rowsOf
     */
    append(rowsOf: TabularData.DataFrame): void;
    /**
     * Adds the rows of a slice from a data frame.
     * @paramLabel _
     */
    append(param1: TabularData.DataFrame): void;
    /**
     * Adds the rows of a slice from a data frame.
     * @paramLabel _
     */
    append(param1: TabularData.DataFrame.Slice): void;
    /**
     * Returns a selection of rows that satisfy a predicate.
     * @paramLabel on
     * @paramLabel _
     * @paramLabel _
     */
    filter<T>(on: Swift.String, param2: T, param3: (param0: (T))=> Swift.Bool): TabularData.DataFrame.Slice;
    /**
     * Returns a selection of rows that satisfy a predicate.
     * @paramLabel on
     * @paramLabel _
     */
    filter<T>(on: TabularData.ColumnID<T>, param2: (param0: (T))=> Swift.Bool): TabularData.DataFrame.Slice;
    /**
     * Returns a selection of rows that satisfy a predicate.
     * @paramLabel _
     */
    filter(param1: (param0: (TabularData.DataFrame.Row))=> Swift.Bool): TabularData.DataFrame.Slice;
    /**
     * Generates a data frame that includes the columns you select with a list of names.
     * @paramLabel columnNames
     */
    selecting<S>(columnNames: S): TabularData.DataFrame;
    /**
     * Generates a data frame that includes the columns you select with a list of names.
     * @paramLabel columnNames
     */
    selecting(columnNames: Swift.String[]): TabularData.DataFrame;
    /**
     * Hashes the essential components of the data frame by feeding them into a hasher.
     * @paramLabel into
     */
    hash(into: Swift.Hasher): void;
    /**
     * The hash value.
     */
    hashValue: Swift.Int
    /**
     * Creates a new data frame with a slice of rows from another data frame.
     * @paramLabel dictionaryLiteral
     */
    constructor(dictionaryLiteral: [Swift.String, any[]][]);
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
     * @paramLabel _
     * @paramLabel _
     * @paramLabel into
     * @paramLabel transform
     */
    combineColumns<E1, E2, R>(param1: Swift.String, param2: Swift.String, into: Swift.String, transform: (param0: [E1, E2])=> R): void;
    /**
     * @paramLabel _
     * @paramLabel _
     * @paramLabel into
     * @paramLabel transform
     */
    combineColumns<E1, E2, R>(param1: TabularData.ColumnID<E1>, param2: TabularData.ColumnID<E2>, into: Swift.String, transform: (param0: [E1, E2])=> R): void;
    /**
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel into
     * @paramLabel transform
     */
    combineColumns<E1, E2, E3, R>(param1: Swift.String, param2: Swift.String, param3: Swift.String, into: Swift.String, transform: (param0: [E1, E2, E3])=> R): void;
    /**
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel into
     * @paramLabel transform
     */
    combineColumns<E1, E2, E3, R>(param1: TabularData.ColumnID<E1>, param2: TabularData.ColumnID<E2>, param3: TabularData.ColumnID<E3>, into: Swift.String, transform: (param0: [E1, E2, E3])=> R): void;
    /**
     * Creates a new data frame with a slice of rows from another data frame.
     * @paramLabel contentsOfCSVFile
     * @paramLabel columns
     * @paramLabel rows
     * @paramLabel types
     * @paramLabel options
     */
    constructor(contentsOfCSVFile: Foundation.URL, columns: Swift.String[], rows: Swift.Range<Swift.Int>, types: , options: TabularData.CSVReadingOptions);
    /**
     * Creates a new data frame with a slice of rows from another data frame.
     * @paramLabel csvData
     * @paramLabel columns
     * @paramLabel rows
     * @paramLabel types
     * @paramLabel options
     */
    constructor(csvData: Foundation.Data, columns: Swift.String[], rows: Swift.Range<Swift.Int>, types: , options: TabularData.CSVReadingOptions);
    /**
     * The underlying data frame.
     */
    base: TabularData.DataFrame
    /**
     * @paramLabel _
     * @paramLabel inColumn
     * @paramLabel using
     */
    decode<T, Decoder>(param1: T, inColumn: Swift.String, using: Decoder): void;
    /**
     * @paramLabel _
     * @paramLabel inColumn
     * @paramLabel using
     */
    decode<T, Decoder>(param1: T, inColumn: TabularData.ColumnID<Decoder.Input>, using: Decoder): void;
    /**
     * Arranges the rows of a data frame according to a column that you select by its name.
     * @paramLabel on
     * @paramLabel order
     */
    sort(on: Swift.String, order: TabularData.Order): void;
    /**
     * Arranges the rows of a data frame according to a column that you select by its name.
     * @paramLabel on
     * @paramLabel _
     * @paramLabel order
     */
    sort<T>(on: Swift.String, param2: T, order: TabularData.Order): void;
    /**
     * Arranges the rows of a data frame according to a column that you select by its name.
     * @paramLabel on
     * @paramLabel order
     */
    sort<T>(on: TabularData.ColumnID<T>, order: TabularData.Order): void;
    /**
     * Arranges the rows of a data frame according to a column that you select by its name.
     * @paramLabel on
     * @paramLabel _
     * @paramLabel order
     */
    sort<T0, T1>(on: TabularData.ColumnID<T0>, param2: TabularData.ColumnID<T1>, order: TabularData.Order): void;
    /**
     * Arranges the rows of a data frame according to a column that you select by its name.
     * @paramLabel on
     * @paramLabel _
     * @paramLabel _
     * @paramLabel order
     */
    sort<T0, T1, T2>(on: TabularData.ColumnID<T0>, param2: TabularData.ColumnID<T1>, param3: TabularData.ColumnID<T2>, order: TabularData.Order): void;
    /**
     * Arranges the rows of a data frame according to a column that you select by its name.
     * @paramLabel on
     * @paramLabel by
     */
    sort<T>(on: TabularData.ColumnID<T>, by: (param0: [T, T])=> Swift.Bool): void;
    /**
     * Arranges the rows of a data frame according to a column that you select by its name.
     * @paramLabel on
     * @paramLabel _
     * @paramLabel by
     */
    sort<T>(on: Swift.String, param2: T, by: (param0: [T, T])=> Swift.Bool): void;
    /**
     * A text representation of the data frame.
     */
    description: Swift.String
    /**
     * A text representation of the data frame suitable for debugging.
     */
    debugDescription: Swift.String
    /**
     * A mirror that reflects the data frame.
     */
    customMirror: Swift.Mirror
    /**
     * Creates a new data frame with a slice of rows from another data frame.
     * @paramLabel contentsOfJSONFile
     * @paramLabel columns
     * @paramLabel types
     * @paramLabel options
     */
    constructor(contentsOfJSONFile: Foundation.URL, columns: Swift.String[], types: , options: TabularData.JSONReadingOptions);
    /**
     * Creates a new data frame with a slice of rows from another data frame.
     * @paramLabel jsonData
     * @paramLabel columns
     * @paramLabel types
     * @paramLabel options
     */
    constructor(jsonData: Foundation.Data, columns: Swift.String[], types: , options: TabularData.JSONReadingOptions);
    /**
     * @paramLabel _
     * @paramLabel _
     * @paramLabel using
     */
    encodeColumn<T, Encoder>(param1: Swift.String, param2: T, using: Encoder): void;
    /**
     * @paramLabel _
     * @paramLabel using
     */
    encodeColumn<T, Encoder>(param1: TabularData.ColumnID<T>, using: Encoder): void;
    /**
     * @paramLabel _
     */
    explodeColumn<T>(param1: TabularData.ColumnID<T>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    explodeColumn<T>(param1: Swift.String, param2: T): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    explodingColumn<T>(param1: Swift.String, param2: T): TabularData.DataFrame;
    /**
     * @paramLabel _
     */
    explodingColumn<T>(param1: TabularData.ColumnID<T>): TabularData.DataFrame;
    /**
     * Creates a new data frame with a slice of rows from another data frame.
     * @paramLabel contentsOfSFrameDirectory
     * @paramLabel columns
     * @paramLabel rows
     */
    constructor(contentsOfSFrameDirectory: Foundation.URL, columns: Swift.String[], rows: Swift.Range<Swift.Int>);
    /**
     * Creates a grouping of rows that the method selects
 
by choosing unique values in a column.
     * @paramLabel by
     */
    grouped(by: Swift.String): TabularData.RowGroupingProtocol;
}