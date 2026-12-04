export * from "./ColumnNames"
export * from "./Rows"
export * from "./Row"
export * from "./PackType"
export * from "./Aggregator"
export * from "./JoinType"
export * from "./ParsingOptions"

import * as Foundation from 'Foundation';
import * as CreateML from 'CreateML';
import * as Swift from 'Swift';

/**
 * A table of data for training or evaluating a machine learning model.
 */
export class MLDataTable{
    /**
     * The underlying error present when the data table is invalid.
     */
    error: Error
    /**
     * A Boolean value that indicates whether the data table is valid.
     */
    isValid: Swift.Bool
    /**
     * The number of rows and columns in the data table.
     */
    size: [Swift.Int, Swift.Int]
    /**
     * The type of the data in each column.
     */
    columnTypes: 
    /**
     * Creates an empty table containing no rows or columns.
     */
    constructor();
    /**
     * Creates an empty table containing no rows or columns.
     * @paramLabel contentsOf
     * @paramLabel options
     */
    constructor(contentsOf: Foundation.URL, options: CreateML.MLDataTable.ParsingOptions);
    /**
     * Creates an empty table containing no rows or columns.
     * @paramLabel namedColumns
     */
    constructor(namedColumns: );
    /**
     * Creates an empty table containing no rows or columns.
     * @paramLabel dictionary
     */
    constructor(dictionary: );
    /**
     * Adds an untyped column to the table.
     * @paramLabel _
     * @paramLabel named
     */
    addColumn(param1: CreateML.MLUntypedColumn, named: Swift.String): void;
    /**
     * Adds an untyped column to the table.
     * @paramLabel _
     * @paramLabel named
     */
    addColumn<Element>(param1: CreateML.MLDataColumn<Element>, named: Swift.String): void;
    /**
     * Removes the column with the specified name.
     * @paramLabel named
     */
    removeColumn(named: Swift.String): void;
    /**
     * Changes the name of an existing column.
     * @paramLabel named
     * @paramLabel to
     */
    renameColumn(named: Swift.String, to: Swift.String): void;
    /**
     * Appends the contents of the given data table to the end of this data
 
table.
     * @paramLabel contentsOf
     */
    append(contentsOf: CreateML.MLDataTable): void;
    /**
     * @paramLabel proportion
     * @paramLabel by
     * @paramLabel on
     * @paramLabel seed
     */
    randomSplitBySequence(proportion: Swift.Double, by: Swift.String, on: Swift.String, seed: Swift.Int): [CreateML.MLDataTable, CreateML.MLDataTable];
    /**
     * Creates two mutually exclusive, randomly divided subsets of the table.
     * @paramLabel by
     * @paramLabel seed
     */
    randomSplit(by: Swift.Double, seed: Swift.Int): [CreateML.MLDataTable, CreateML.MLDataTable];
    /**
     * Randomly split a MLDataTable into a number partitions while stratifying on a user-define label column.
     * @paramLabel proportions
     * @paramLabel on
     * @paramLabel seed
     */
    stratifiedSplit(proportions: Swift.Double[], on: Swift.String, seed: Swift.Int): CreateML.MLDataTable;
    /**
     * Randomly split a MLDataTable into a number partitions while stratifying on a user-define label column.
     * @paramLabel proportions
     * @paramLabel on
     * @paramLabel generator
     */
    stratifiedSplit<RNG>(proportions: Swift.Double[], on: Swift.String, generator: RNG): CreateML.MLDataTable;
    /**
     * Randomly split a MLDataTable into partitions on a user-define label column, while keeping rows from the same sequence in the original order.
     * @paramLabel proportions
     * @paramLabel by
     * @paramLabel on
     * @paramLabel generator
     */
    stratifiedSplitBySequence<RNG>(proportions: Swift.Double[], by: Swift.String, on: Swift.String, generator: RNG): CreateML.MLDataTable;
    /**
     * Randomly split a MLDataTable into partitions on a user-define label column, while keeping rows from the same sequence in the original order.
     * @paramLabel proportions
     * @paramLabel by
     * @paramLabel on
     * @paramLabel seed
     */
    stratifiedSplitBySequence(proportions: Swift.Double[], by: Swift.String, on: Swift.String, seed: Swift.Int): CreateML.MLDataTable;
    /**
     * Creates a subset of the table by randomly selecting the given proportion
 
of rows.
     * @paramLabel by
     * @paramLabel seed
     */
    randomSample(by: Swift.Double, seed: Swift.Int): CreateML.MLDataTable;
    /**
     * @paramLabel _
     * @paramLabel of
     */
    intersect<T>(param1: T[], of: Swift.String): CreateML.MLDataTable;
    /**
     * @paramLabel _
     * @paramLabel of
     */
    exclude<T>(param1: T[], of: Swift.String): CreateML.MLDataTable;
    /**
     * Creates a new data table by merging two data tables by the given
 
columns.
     * @paramLabel with
     * @paramLabel on
     * @paramLabel type
     */
    join(_with: CreateML.MLDataTable, on: Swift.String[], type: CreateML.MLDataTable.JoinType): CreateML.MLDataTable;
    /**
     * @paramLabel columnsNamed
     * @paramLabel aggregators
     */
    group<S>(columnsNamed: Swift.String[], aggregators: S): CreateML.MLDataTable;
    /**
     * @paramLabel _
     */
    map<T>(param1: (param0: (CreateML.MLDataTable.Row))=> T): CreateML.MLDataColumn<T>;
    /**
     * @paramLabel _
     */
    map<T>(param1: (param0: (CreateML.MLDataTable.Row))=> T): CreateML.MLDataColumn<T>;
    /**
     * Creates a subset of the table by removing any row missing one or more
 
values.
     */
    dropMissing(): CreateML.MLDataTable;
    /**
     * Creates a modified copy of the table by filling in the missing values in
 
the named column.
     * @paramLabel columnNamed
     * @paramLabel with
     */
    fillMissing(columnNamed: Swift.String, _with: CreateML.MLDataValue): CreateML.MLDataTable;
    /**
     * Creates a subset of the table by removing all duplicate rows.
     */
    dropDuplicates(): CreateML.MLDataTable;
    /**
     * Creates a subset of the table given a number of initial rows.
     * @paramLabel _
     */
    prefix(param1: Swift.Int): CreateML.MLDataTable;
    /**
     * Creates a subset of the table given a number of final rows.
     * @paramLabel _
     */
    suffix(param1: Swift.Int): CreateML.MLDataTable;
    /**
     * Creates a new data table by sorting the table by the given column.
     * @paramLabel columnNamed
     * @paramLabel byIncreasingOrder
     */
    sort(columnNamed: Swift.String, byIncreasingOrder: Swift.Bool): CreateML.MLDataTable;
    /**
     * Creates a new data table where duplicate row values in the given column
 
are condensed into a new sequence-type column.
     * @paramLabel columnNamed
     * @paramLabel to
     */
    expand(columnNamed: Swift.String, to: Swift.String): CreateML.MLDataTable;
    /**
     * Creates a new data table where duplicate row values in the given column
 
are condensed into a new sequence-type column.
     * @paramLabel columnNamed
     * @paramLabel to
     */
    condense(columnNamed: Swift.String, to: Swift.String): CreateML.MLDataTable;
    /**
     * Creates a new data table with an additional column that contains the
 
combined values of the given columns.
     * @paramLabel columnsNamed
     * @paramLabel to
     * @paramLabel type
     * @paramLabel filling
     */
    pack(columnsNamed: Swift.String[], to: Swift.String, type: CreateML.MLDataTable.PackType, filling: CreateML.MLDataValue): CreateML.MLDataTable;
    /**
     * Creates a new data table with additional columns that contain the
 
unpacked collections in the given column.
     * @paramLabel columnNamed
     * @paramLabel valueTypes
     * @paramLabel indexSubset
     * @paramLabel keySubset
     */
    unpack(columnNamed: Swift.String, valueTypes: CreateML.MLDataValue.ValueType[], indexSubset: Swift.Int[], keySubset: Swift.String[]): CreateML.MLDataTable;
    /**
     * Exports a binary file of the data table to the given directory path.
     * @paramLabel to
     */
    write(to: Foundation.URL): void;
    /**
     * Exports a binary file of the data table to the given directory path.
     * @paramLabel toDirectory
     */
    write(toDirectory: Swift.String): void;
    /**
     * Exports a CSV file of the data table to the given directory path.
     * @paramLabel to
     */
    writeCSV(to: Foundation.URL): void;
    /**
     * Exports a CSV file of the data table to the given directory path.
     * @paramLabel toFile
     */
    writeCSV(toFile: Swift.String): void;
    /**
     * The rows of data in the table.
     */
    rows: CreateML.MLDataTable.Rows
    /**
     * A description of the data table shown in a playground.
     */
    playgroundDescription: any
    /**
     * A text representation of the data table.
     */
    description: Swift.String
    /**
     * The names of the columns in the data table.
     */
    columnNames: CreateML.MLDataTable.ColumnNames
}