import * as TabularData from 'TabularData';
import * as Any from 'Any';
import * as Swift from 'Swift';

/**
 * A collection that represents a selection, potentially with gaps, of elements from a typed column.
 */
export class DiscontiguousColumnSlice<WrappedElement>{
    /**
     * The name of the slice’s parent column.
     */
    name: Swift.String
    /**
     * The underlying type of the column’s elements.
     */
    wrappedElementType: Any.Type
    /**
     * A prototype that creates type-erased columns with the same underlying type as the column slice.
     */
    prototype: TabularData.AnyColumnPrototype
    /**
     * Creates a slice with the contents of a column.
     * @paramLabel _
     */
    constructor<WrappedElement>(param1: TabularData.Column<WrappedElement>);
    /**
     * Creates a slice with the contents of a column.
     * @paramLabel column
     * @paramLabel ranges
     */
    constructor<WrappedElement>(column: TabularData.Column<WrappedElement>, ranges: Swift.Range<Swift.Int>[]);
    /**
     * @paramLabel _
     */
    map<WrappedElement, T>(param1: (param0: (WrappedElement))=> T): TabularData.Column<T>;
    /**
     * Generates a slice that contains the elements that satisfy the predicate.
     * @paramLabel _
     */
    filter<WrappedElement>(param1: (param0: (WrappedElement))=> Swift.Bool): TabularData.DiscontiguousColumnSlice<WrappedElement>;
    /**
     * Generates a type-erased copy of the column slice.
     */
    eraseToAnyColumn<WrappedElement>(): TabularData.AnyColumnSlice;
    /**
     * Generates a categorical summary of the column slice’s elements.
     */
    summary<WrappedElement>(): TabularData.CategoricalSummary<WrappedElement>;
    /**
     * The index of the initial element in the column slice.
     */
    startIndex: Swift.Int
    /**
     * The index of the final element in the column slice.
     */
    endIndex: Swift.Int
    /**
     * Returns the first index where the specified value appears in the
 
collection.
     * @paramLabel after
     */
    index<WrappedElement>(after: Swift.Int): Swift.Int;
    /**
     * Returns the first index where the specified value appears in the
 
collection.
     * @paramLabel before
     */
    index<WrappedElement>(before: Swift.Int): Swift.Int;
    /**
     * The number of elements in the column slice.
     */
    count: Swift.Int
    /**
     * The number of missing elements in the column slice.
     */
    missingCount: Swift.Int
    /**
     * Returns a Boolean that indicates whether the element at the index is missing.
     * @paramLabel at
     */
    isNil<WrappedElement>(at: Swift.Int): Swift.Bool;
    /**
     * Hashes the essential components of the column slice by feeding them into a hasher.
     * @paramLabel into
     */
    hash<WrappedElement>(into: Swift.Hasher): void;
    /**
     * Generates a discontiguous slice that contains unique elements.
     */
    distinct<WrappedElement>(): TabularData.DiscontiguousColumnSlice<WrappedElement>;
    /**
     * The hash value.
     */
    hashValue: Swift.Int
    /**
     * Returns the minimum element in the sequence, using the given predicate as
 
the comparison between elements.
     */
    min<WrappedElement>(): WrappedElement;
    /**
     * Returns the maximum element in the sequence, using the given predicate
 
as the comparison between elements.
     */
    max<WrappedElement>(): WrappedElement;
    /**
     * Returns the index of the element with the lowest value, ignoring missing elements.
     */
    argmin<WrappedElement>(): Swift.Int;
    /**
     * Returns the index of the element with the highest value, ignoring missing elements.
     */
    argmax<WrappedElement>(): Swift.Int;
    /**
     * Returns the sum of the column slice’s elements, ignoring missing elements.
     */
    sum<WrappedElement>(): WrappedElement;
    /**
     * Returns the mean average of the integer slice’s elements, ignoring missing elements.
     */
    mean<WrappedElement>(): WrappedElement;
    /**
     * Returns the standard deviation of the floating-point column slice’s elements, ignoring missing elements.
     * @paramLabel deltaDegreesOfFreedom
     */
    standardDeviation<WrappedElement>(deltaDegreesOfFreedom: Swift.Int): WrappedElement;
    /**
     * Returns the mean average of the integer slice’s elements, ignoring missing elements.
     */
    mean<WrappedElement>(): Swift.Double;
    /**
     * Returns the standard deviation of the floating-point column slice’s elements, ignoring missing elements.
     * @paramLabel deltaDegreesOfFreedom
     */
    standardDeviation<WrappedElement>(deltaDegreesOfFreedom: Swift.Int): Swift.Double;
    /**
     * A text representation of the column slice.
     */
    description: Swift.String
    /**
     * A text representation of the column slice suitable for debugging.
     */
    debugDescription: Swift.String
    /**
     * A mirror that reflects the column slice.
     */
    customMirror: Swift.Mirror
    /**
     * Generates a numeric summary of the floating-point column slice’s elements.
     */
    numericSummary<WrappedElement>(): TabularData.NumericSummary<WrappedElement>;
    /**
     * Generates a numeric summary of the floating-point column slice’s elements.
     */
    numericSummary<WrappedElement>(): TabularData.NumericSummary<Swift.Double>;
}