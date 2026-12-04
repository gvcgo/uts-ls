import * as Foundation from 'Foundation';
import * as TabularData from 'TabularData';
import * as Swift from 'Swift';

/**
 * A collection of row selections that have the same value in a column.
 */
export class RowGrouping<GroupingKey>{
    /**
     * A text representation of the row grouping.
     */
    description: Swift.String
    /**
     * Creates a row grouping from a list of groups.
     * @paramLabel groups
     * @paramLabel groupKeysColumnName
     */
    constructor<GroupingKey, D>(groups: [GroupingKey, D][], groupKeysColumnName: Swift.String);
    /**
     * Generates a data frame with two columns, one that has a row for each group key and another for the number of
 
rows in the group.
     * @paramLabel order
     */
    counts<GroupingKey>(order: TabularData.Order): TabularData.DataFrame;
    /**
     * @paramLabel on
     * @paramLabel naming
     * @paramLabel transform
     */
    aggregated<GroupingKey, Element, Result>(on: Swift.String[], naming: (param0: (Swift.String))=> Swift.String, transform: (param0: (TabularData.DiscontiguousColumnSlice<Element>))=> Result): TabularData.DataFrame;
    /**
     * Generates a data frame that contains all the rows from each group in the row grouping.
     */
    ungrouped<GroupingKey>(): TabularData.DataFrame;
    /**
     * Returns a row grouping containing only the groups that satisfy a predicate.
     * @paramLabel _
     */
    filter<GroupingKey>(param1: (param0: (TabularData.DataFrame.Slice))=> Swift.Bool): TabularData.RowGrouping<GroupingKey>;
    /**
     * Generates a row grouping that applies a transformation closure to each group in the original.
     * @paramLabel _
     */
    mapGroups<GroupingKey>(param1: (param0: (TabularData.DataFrame.Slice))=> TabularData.DataFrame): TabularData.RowGrouping<GroupingKey>;
    /**
     * Generates two row groupings by randomly splitting the original with a proportion and a seed number.
     * @paramLabel by
     * @paramLabel seed
     */
    randomSplit<GroupingKey>(by: Swift.Double, seed: Swift.Int): [TabularData.RowGrouping<GroupingKey>, TabularData.RowGrouping<GroupingKey>];
    /**
     * Creates a row grouping from a list of groups.
     * @paramLabel frame
     * @paramLabel columnName
     * @paramLabel timeUnit
     */
    constructor<GroupingKey = Swift.Int, D>(frame: D, columnName: Swift.String, timeUnit: Foundation.Calendar.Component);
    /**
     * The index of the initial group in the row grouping.
     */
    startIndex: Swift.Int
    /**
     * The index of the final group in the row grouping.
     */
    endIndex: Swift.Int
    /**
     * Returns the index immediately before an element index.
     * @paramLabel after
     */
    index<GroupingKey>(after: Swift.Int): Swift.Int;
    /**
     * Returns the index immediately before an element index.
     * @paramLabel before
     */
    index<GroupingKey>(before: Swift.Int): Swift.Int;
    /**
     * The number of elements in the collection.
     */
    count: Swift.Int
    /**
     * Generates a group summaries instance for the columns you select by name.
     */
    summary<GroupingKey>(): TabularData.GroupSummaries;
    /**
     * Generates a group summaries instance for the columns you select by name.
     * @paramLabel of
     */
    summary<GroupingKey>(of: Swift.String[]): TabularData.GroupSummaries;
}