import * as CreateML from 'CreateML';
import * as Swift from 'Swift';

/**
 * A column of typed values in a data table.
 */
export class MLDataColumn<Element>{
    /**
     * The number of elements in the column.
     */
    count: Swift.Int
    isEmpty: Swift.Bool
    /**
     * The underlying error present when the column is invalid.
     */
    error: Error
    /**
     * A Boolean value that indicates whether the column is valid.
     */
    isValid: Swift.Bool
    /**
     * Constructs a new Column containing the specified number of a single, repeated MLDataValue.
     * @paramLabel _
     */
    constructor<Element = S.Element, S>(param1: S);
    /**
     * Constructs a new Column containing the specified number of a single, repeated MLDataValue.
     * @paramLabel repeating
     * @paramLabel count
     */
    constructor<Element>(repeating: CreateML.MLDataValue, count: Swift.Int);
    /**
     * Constructs a new Column containing the specified number of a single, repeated MLDataValue.
     * @paramLabel repeating
     * @paramLabel count
     */
    constructor<Element>(repeating: Element, count: Swift.Int);
    /**
     * Constructs a new Column containing the specified number of a single, repeated MLDataValue.
     */
    constructor<Element>();
    /**
     * Appends the elements of the given column to the end of this column.
     * @paramLabel contentsOf
     */
    append<Element>(contentsOf: CreateML.MLDataColumn<Element>): void;
    /**
     * @paramLabel _
     */
    map<Element, T>(param1: (param0: (Element))=> T): CreateML.MLDataColumn<T>;
    /**
     * @paramLabel _
     */
    map<Element, T>(param1: (param0: (Element))=> T): CreateML.MLDataColumn<T>;
    /**
     * @paramLabel _
     */
    mapMissing<Element, T>(param1: (param0: (Element))=> T): CreateML.MLDataColumn<T>;
    /**
     * @paramLabel to
     */
    map<Element, T>(to: T): CreateML.MLDataColumn<T>;
    /**
     * Creates a subset of the column by removing all elements without a value.
     */
    dropMissing<Element>(): CreateML.MLDataColumn<Element>;
    /**
     * Creates a modified copy of the column such that every missing element is
 
replaced with the given value.
     * @paramLabel with
     */
    fillMissing<Element>(_with: Element): CreateML.MLDataColumn<Element>;
    /**
     * Creates a subset of the column by removing all duplicate elements.
     */
    dropDuplicates<Element>(): CreateML.MLDataColumn<Element>;
    /**
     * Creates a subset of the column, given a number of initial elements.
     * @paramLabel _
     */
    prefix<Element>(param1: Swift.Int): CreateML.MLDataColumn<Element>;
    /**
     * Creates a subset of the column, given a number of final elements.
     * @paramLabel _
     */
    suffix<Element>(param1: Swift.Int): CreateML.MLDataColumn<Element>;
    /**
     * Returns a new MLDataColumn containing values sorted by the specified order.
     * @paramLabel byIncreasingOrder
     */
    sort<Element>(byIncreasingOrder: Swift.Bool): CreateML.MLDataColumn<Element>;
    /**
     * Returns a new MLDataColumn by copying the original MLDataColumn
     */
    copy<Element>(): CreateML.MLDataColumn<Element>;
    /**
     * Creates a new column by immediately evaluating any lazily applied data
 
processing operations stored in the column.
     */
    materialize<Element>(): CreateML.MLDataColumn<Element>;
    /**
     * Accesses the element at the given index.
     * @paramLabel at
     */
    element<Element>(at: Swift.Int): Element;
    /**
     * Constructs a new Column containing the specified number of a single, repeated MLDataValue.
     * @paramLabel column
     */
    constructor<Element = Swift.Int, T>(column: CreateML.MLDataColumn<T>);
    /**
     * Returns the sum of the elements in a column of doubles.
     */
    sum<Element = Swift.Int>(): Swift.Int;
    /**
     * Returns the element with the lowest value in a column of doubles.
     */
    min<Element = Swift.Int>(): Swift.Int;
    /**
     * Returns the element with the highest value in a column of doubles.
     */
    max<Element = Swift.Int>(): Swift.Int;
    /**
     * Returns the standard deviation of the elements in a column of doubles.
     */
    std<Element = Swift.Int>(): Swift.Double;
    /**
     * Returns the arithmetic mean of the elements in a column of doubles.
     */
    mean<Element = Swift.Int>(): Swift.Double;
    /**
     * Constructs a new Column containing the specified number of a single, repeated MLDataValue.
     * @paramLabel column
     */
    constructor<Element = Swift.Double, T>(column: CreateML.MLDataColumn<T>);
    /**
     * Returns the sum of the elements in a column of doubles.
     */
    sum<Element = Swift.Double>(): Swift.Double;
    /**
     * Returns the element with the lowest value in a column of doubles.
     */
    min<Element = Swift.Double>(): Swift.Double;
    /**
     * Returns the element with the highest value in a column of doubles.
     */
    max<Element = Swift.Double>(): Swift.Double;
    /**
     * Returns the standard deviation of the elements in a column of doubles.
     */
    std<Element = Swift.Double>(): Swift.Double;
    /**
     * Returns the arithmetic mean of the elements in a column of doubles.
     */
    mean<Element = Swift.Double>(): Swift.Double;
    /**
     * Standard deviation of the Elements in the MLDataColumn.
     */
    stdev<Element = Swift.Int>(): Swift.Double;
    /**
     * Standard deviation of the Elements in the MLDataColumn.
     */
    stdev<Element = Swift.Double>(): Swift.Double;
    /**
     * Constructs a new Column containing the specified number of a single, repeated MLDataValue.
     * @paramLabel column
     */
    constructor<Element = Swift.String, T>(column: CreateML.MLDataColumn<T>);
    /**
     * Constructs a new Column containing the specified number of a single, repeated MLDataValue.
     * @paramLabel column
     */
    constructor<Element = CreateML.MLDataValue.SequenceType, T>(column: CreateML.MLDataColumn<T>);
    /**
     * Constructs a new Column containing the specified number of a single, repeated MLDataValue.
     * @paramLabel column
     */
    constructor<Element = [Swift.Int], T>(column: CreateML.MLDataColumn<T>);
    /**
     * Constructs a new Column containing the specified number of a single, repeated MLDataValue.
     * @paramLabel column
     */
    constructor<Element = [Swift.Double], T>(column: CreateML.MLDataColumn<T>);
    /**
     * Constructs a new Column containing the specified number of a single, repeated MLDataValue.
     * @paramLabel column
     */
    constructor<Element = [Swift.String], T>(column: CreateML.MLDataColumn<T>);
    /**
     * Constructs a new Column containing the specified number of a single, repeated MLDataValue.
     * @paramLabel column
     */
    constructor<Element = CreateML.MLDataValue.DictionaryType, T>(column: CreateML.MLDataColumn<T>);
    /**
     * The custom mirror for this instance.
     */
    customMirror: Swift.Mirror
    /**
     * A text representation of the column.
     */
    description: Swift.String
    /**
     * A text representation of the column for debugging.
     */
    debugDescription: Swift.String
    /**
     * A description of the column shown in a playground.
     */
    playgroundDescription: any
}