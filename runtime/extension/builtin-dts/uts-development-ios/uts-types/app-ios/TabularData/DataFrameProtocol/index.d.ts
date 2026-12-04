import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as Self from 'Self';
import * as TabularData from 'TabularData';

export interface DataFrameProtocol<Self.ColumnType>{
    /**
     * The underlying data frame.
     */
    base: TabularData.DataFrame
    /**
     * The rows of the underlying data frame.
     */
    rows: TabularData.DataFrame.Rows
    /**
     * The columns of the underlying data frame.
     */
    columns: Self.ColumnType[]
    /**
     * The number or rows and columns of the data frame type.
     */
    shape: [Swift.Int, Swift.Int]
    /**
     * Generates two data frame slices by randomly splitting the rows of the data table.
     * @paramLabel by
     * @paramLabel seed
     */
    randomSplit<DataFrameProtocol>(by: Swift.Double, seed: Swift.Int): [TabularData.DataFrame.Slice, TabularData.DataFrame.Slice];
    /**
     * Generates two data frame slices by randomly splitting the rows of the data table.
     * @paramLabel by
     * @paramLabel using
     */
    randomSplit<DataFrameProtocol, G>(by: Swift.Double, using: G): [TabularData.DataFrame.Slice, TabularData.DataFrame.Slice];
    /**
     * Generates two data frames by randomly splitting the rows of multiple columns,
 
which you select by their names, into strata.
     * @paramLabel on
     * @paramLabel by
     * @paramLabel randomSeed
     */
    stratifiedSplit<DataFrameProtocol>(on: Swift.String, by: Swift.Double, randomSeed: Swift.Int): [TabularData.DataFrame, TabularData.DataFrame];
    /**
     * Generates two data frames by randomly splitting the rows of multiple columns,
 
which you select by their names, into strata.
     * @paramLabel on
     * @paramLabel by
     * @paramLabel randomSeed
     */
    stratifiedSplit<DataFrameProtocol>(on: Swift.String[], by: Swift.Double, randomSeed: Swift.Int): [TabularData.DataFrame, TabularData.DataFrame];
    /**
     * Generates two data frames by randomly splitting the rows of multiple columns,
 
which you select by their names, into strata.
     * @paramLabel on
     * @paramLabel by
     * @paramLabel randomSeed
     */
    stratifiedSplit<DataFrameProtocol, T>(on: TabularData.ColumnID<T>, by: Swift.Double, randomSeed: Swift.Int): [TabularData.DataFrame, TabularData.DataFrame];
    /**
     * Generates two data frames by randomly splitting the rows of multiple columns,
 
which you select by their names, into strata.
     * @paramLabel on
     * @paramLabel _
     * @paramLabel by
     * @paramLabel randomSeed
     */
    stratifiedSplit<DataFrameProtocol, T0, T1>(on: TabularData.ColumnID<T0>, param2: TabularData.ColumnID<T1>, by: Swift.Double, randomSeed: Swift.Int): [TabularData.DataFrame, TabularData.DataFrame];
    /**
     * Generates two data frames by randomly splitting the rows of multiple columns,
 
which you select by their names, into strata.
     * @paramLabel on
     * @paramLabel _
     * @paramLabel _
     * @paramLabel by
     * @paramLabel randomSeed
     */
    stratifiedSplit<DataFrameProtocol, T0, T1, T2>(on: TabularData.ColumnID<T0>, param2: TabularData.ColumnID<T1>, param3: TabularData.ColumnID<T2>, by: Swift.Double, randomSeed: Swift.Int): [TabularData.DataFrame, TabularData.DataFrame];
    /**
     * Creates a CSV file with the contents of the data frame type.
     * @paramLabel to
     * @paramLabel options
     */
    writeCSV<DataFrameProtocol>(to: Foundation.URL, options: TabularData.CSVWritingOptions): void;
    /**
     * Generates a CSV data instance of the data frame type.
     * @paramLabel options
     */
    csvRepresentation<DataFrameProtocol>(options: TabularData.CSVWritingOptions): Foundation.Data;
    /**
     * A Boolean that indicates whether the data frame type is empty.
     */
    isEmpty: Swift.Bool
    /**
     * Generates a data frame by copying the data frame’s rows and then sorting the rows according to a column
 
that you select by its name.
     * @paramLabel on
     * @paramLabel order
     */
    sorted<DataFrameProtocol>(on: Swift.String, order: TabularData.Order): TabularData.DataFrame;
    /**
     * Generates a data frame by copying the data frame’s rows and then sorting the rows according to a column
 
that you select by its name.
     * @paramLabel on
     * @paramLabel _
     * @paramLabel order
     */
    sorted<DataFrameProtocol, T>(on: Swift.String, param2: T, order: TabularData.Order): TabularData.DataFrame;
    /**
     * Generates a data frame by copying the data frame’s rows and then sorting the rows according to a column
 
that you select by its name.
     * @paramLabel on
     * @paramLabel order
     */
    sorted<DataFrameProtocol, T>(on: TabularData.ColumnID<T>, order: TabularData.Order): TabularData.DataFrame;
    /**
     * Generates a data frame by copying the data frame’s rows and then sorting the rows according to a column
 
that you select by its name.
     * @paramLabel on
     * @paramLabel _
     * @paramLabel order
     */
    sorted<DataFrameProtocol, T0, T1>(on: TabularData.ColumnID<T0>, param2: TabularData.ColumnID<T1>, order: TabularData.Order): TabularData.DataFrame;
    /**
     * Generates a data frame by copying the data frame’s rows and then sorting the rows according to a column
 
that you select by its name.
     * @paramLabel on
     * @paramLabel _
     * @paramLabel _
     * @paramLabel order
     */
    sorted<DataFrameProtocol, T0, T1, T2>(on: TabularData.ColumnID<T0>, param2: TabularData.ColumnID<T1>, param3: TabularData.ColumnID<T2>, order: TabularData.Order): TabularData.DataFrame;
    /**
     * Generates a data frame by copying the data frame’s rows and then sorting the rows according to a column
 
that you select by its name.
     * @paramLabel on
     * @paramLabel _
     * @paramLabel by
     */
    sorted<DataFrameProtocol, T>(on: Swift.String, param2: T, by: (param0: [T, T])=> Swift.Bool): TabularData.DataFrame;
    /**
     * Generates a data frame by copying the data frame’s rows and then sorting the rows according to a column
 
that you select by its name.
     * @paramLabel on
     * @paramLabel by
     */
    sorted<DataFrameProtocol, T>(on: TabularData.ColumnID<T>, by: (param0: [T, T])=> Swift.Bool): TabularData.DataFrame;
    /**
     * Generates a text representation of the data frame type.
     * @paramLabel options
     */
    description<DataFrameProtocol>(options: TabularData.FormattingOptions): Swift.String;
    /**
     * Creates a JSON file with the contents of the data frame.
     * @paramLabel to
     * @paramLabel options
     */
    writeJSON<DataFrameProtocol>(to: Foundation.URL, options: TabularData.JSONWritingOptions): void;
    /**
     * Generates a JSON data instance of the data frame.
     * @paramLabel options
     */
    jsonRepresentation<DataFrameProtocol>(options: TabularData.JSONWritingOptions): Foundation.Data;
    /**
     * Creates a grouping from multiple columns you select by name.
     * @paramLabel by
     */
    grouped<DataFrameProtocol, GroupingKey>(by: TabularData.ColumnID<GroupingKey>): TabularData.RowGrouping<GroupingKey>;
    /**
     * Creates a grouping from multiple columns you select by name.
     * @paramLabel by
     * @paramLabel transform
     */
    grouped<DataFrameProtocol, InputKey, GroupingKey>(by: Swift.String, transform: (param0: (InputKey))=> GroupingKey): TabularData.RowGrouping<GroupingKey>;
    /**
     * Creates a grouping from multiple columns you select by name.
     * @paramLabel by
     * @paramLabel transform
     */
    grouped<DataFrameProtocol, InputKey, GroupingKey>(by: TabularData.ColumnID<InputKey>, transform: (param0: (InputKey))=> GroupingKey): TabularData.RowGrouping<GroupingKey>;
    /**
     * Creates a grouping from multiple columns you select by name.
     * @paramLabel by
     * @paramLabel timeUnit
     */
    grouped<DataFrameProtocol>(by: Swift.String, timeUnit: Foundation.Calendar.Component): TabularData.RowGrouping<Swift.Int>;
    /**
     * Creates a grouping from multiple columns you select by name.
     * @paramLabel by
     * @paramLabel timeUnit
     */
    grouped<DataFrameProtocol>(by: TabularData.ColumnID<Foundation.Date>, timeUnit: Foundation.Calendar.Component): TabularData.RowGrouping<Swift.Int>;
    /**
     * Creates a grouping from multiple columns you select by name.
     * @paramLabel by
     */
    grouped<DataFrameProtocol>(by: Swift.String[]): some;
    /**
     * Creates a grouping from multiple columns you select by name.
     * @paramLabel by
     */
    grouped<DataFrameProtocol, T>(by: TabularData.ColumnID<T>[]): some;
    /**
     * Creates a grouping from multiple columns you select by name.
     * @paramLabel by
     * @paramLabel _
     */
    grouped<DataFrameProtocol, T0, T1>(by: TabularData.ColumnID<T0>, param2: TabularData.ColumnID<T1>): some;
    /**
     * Creates a grouping from multiple columns you select by name.
     * @paramLabel by
     * @paramLabel _
     * @paramLabel _
     */
    grouped<DataFrameProtocol, T0, T1, T2>(by: TabularData.ColumnID<T0>, param2: TabularData.ColumnID<T1>, param3: TabularData.ColumnID<T2>): some;
    /**
     * @paramLabel _
     * @paramLabel on
     * @paramLabel kind
     */
    joined<DataFrameProtocol, R>(param1: R, on: Swift.String, kind: TabularData.JoinKind): TabularData.DataFrame;
    /**
     * @paramLabel _
     * @paramLabel on
     * @paramLabel kind
     */
    joined<DataFrameProtocol, R, T>(param1: R, on: TabularData.ColumnID<T>, kind: TabularData.JoinKind): TabularData.DataFrame;
    /**
     * @paramLabel _
     * @paramLabel on
     * @paramLabel kind
     */
    joined<DataFrameProtocol, R>(param1: R, on: [Swift.String, Swift.String], kind: TabularData.JoinKind): TabularData.DataFrame;
    /**
     * @paramLabel _
     * @paramLabel on
     * @paramLabel kind
     */
    joined<DataFrameProtocol, R, T>(param1: R, on: [TabularData.ColumnID<T>, TabularData.ColumnID<T>], kind: TabularData.JoinKind): TabularData.DataFrame;
}