import * as TabularData from 'TabularData';
import * as Swift from 'Swift';

export interface RowGroupingProtocol<RowGroupingProtocol> extends CustomStringConvertible{
    /**
     * The number of groups in the row grouping.
     */
    count: Swift.Int
    /**
     * Generates a data frame that contains all the rows from each group in the row grouping.
     */
    ungrouped<RowGroupingProtocol>(): TabularData.DataFrame;
    /**
     * Generates a data frame, that you choose how to sort, with two columns, one that has a row for each group key and
 
another for the number or rows in the group.
     * @paramLabel order
     */
    counts<RowGroupingProtocol>(order: TabularData.Order): TabularData.DataFrame;
    /**
     * @paramLabel on
     * @paramLabel naming
     * @paramLabel transform
     */
    aggregated<RowGroupingProtocol, Element, Result>(on: Swift.String[], naming: (param0: (Swift.String))=> Swift.String, transform: (param0: (TabularData.DiscontiguousColumnSlice<Element>))=> Result): TabularData.DataFrame;
    /**
     * Returns a row grouping containing only the groups that satisfy a predicate.
     * @paramLabel _
     */
    filter<RowGroupingProtocol>(param1: (param0: (TabularData.DataFrame.Slice))=> Swift.Bool): RowGroupingProtocol;
    /**
     * Generates a row grouping that applies a transformation closure to each group in the original.
     * @paramLabel _
     */
    mapGroups<RowGroupingProtocol>(param1: (param0: (TabularData.DataFrame.Slice))=> TabularData.DataFrame): RowGroupingProtocol;
    /**
     * Generates two row groupings by randomly splitting the original by a proportion.
     * @paramLabel by
     * @paramLabel seed
     */
    randomSplit<RowGroupingProtocol>(by: Swift.Double, seed: Swift.Int): [RowGroupingProtocol, RowGroupingProtocol];
    /**
     * Generates a group summaries instance of the row grouping’s columns you select by name.
     */
    summary<RowGroupingProtocol>(): TabularData.GroupSummaries;
    /**
     * Generates a group summaries instance of the row grouping’s columns you select by name.
     * @paramLabel of
     */
    summary<RowGroupingProtocol>(of: Swift.String[]): TabularData.GroupSummaries;
    /**
     * Generates a data frame, that you choose how to sort, with two columns, one that has a row for each group key and
 
another for the number or rows in the group.
     */
    counts<RowGroupingProtocol>(): TabularData.DataFrame;
    /**
     * @paramLabel _
     * @paramLabel _
     * @paramLabel order
     */
    sums<RowGroupingProtocol, N>(param1: Swift.String, param2: N, order: TabularData.Order): TabularData.DataFrame;
    /**
     * @paramLabel _
     * @paramLabel order
     */
    sums<RowGroupingProtocol, N>(param1: TabularData.ColumnID<N>, order: TabularData.Order): TabularData.DataFrame;
    /**
     * @paramLabel _
     * @paramLabel _
     * @paramLabel order
     */
    means<RowGroupingProtocol, N>(param1: Swift.String, param2: N, order: TabularData.Order): TabularData.DataFrame;
    /**
     * @paramLabel _
     * @paramLabel order
     */
    means<RowGroupingProtocol, N>(param1: TabularData.ColumnID<N>, order: TabularData.Order): TabularData.DataFrame;
    /**
     * @paramLabel _
     * @paramLabel _
     * @paramLabel quantile
     * @paramLabel order
     */
    quantiles<RowGroupingProtocol, N>(param1: Swift.String, param2: N, quantile: N, order: TabularData.Order): TabularData.DataFrame;
    /**
     * @paramLabel _
     * @paramLabel quantile
     * @paramLabel order
     */
    quantiles<RowGroupingProtocol, N>(param1: TabularData.ColumnID<N>, quantile: N, order: TabularData.Order): TabularData.DataFrame;
    /**
     * @paramLabel _
     * @paramLabel _
     * @paramLabel order
     */
    minimums<RowGroupingProtocol, N>(param1: Swift.String, param2: N, order: TabularData.Order): TabularData.DataFrame;
    /**
     * @paramLabel _
     * @paramLabel order
     */
    minimums<RowGroupingProtocol, N>(param1: TabularData.ColumnID<N>, order: TabularData.Order): TabularData.DataFrame;
    /**
     * @paramLabel _
     * @paramLabel _
     * @paramLabel order
     */
    maximums<RowGroupingProtocol, N>(param1: Swift.String, param2: N, order: TabularData.Order): TabularData.DataFrame;
    /**
     * @paramLabel _
     * @paramLabel order
     */
    maximums<RowGroupingProtocol, N>(param1: TabularData.ColumnID<N>, order: TabularData.Order): TabularData.DataFrame;
    /**
     * @paramLabel on
     * @paramLabel naming
     * @paramLabel transform
     */
    aggregated<RowGroupingProtocol, Element, Result>(on: Swift.String[], naming: (param0: (Swift.String))=> Swift.String, transform: (param0: (TabularData.DiscontiguousColumnSlice<Element>))=> Result): TabularData.DataFrame;
    /**
     * @paramLabel on
     * @paramLabel into
     * @paramLabel transform
     */
    aggregated<RowGroupingProtocol, Element, Result>(on: TabularData.ColumnID<Element>, into: Swift.String, transform: (param0: (TabularData.DiscontiguousColumnSlice<Element>))=> Result): TabularData.DataFrame;
    /**
     * Generates two row groupings by randomly splitting the original by a proportion.
     * @paramLabel by
     */
    randomSplit<RowGroupingProtocol>(by: Swift.Double): [RowGroupingProtocol, RowGroupingProtocol];
    /**
     * Generates a group summaries instance of the row grouping’s columns you select by name.
     * @paramLabel of
     */
    summary<RowGroupingProtocol>(of: Swift.String[]): TabularData.GroupSummaries;
}