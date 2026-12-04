import * as Combine from 'Combine';
import * as TabularData from 'TabularData';
import * as Any from 'Any';
import * as Swift from 'Swift';

/**
 * A column in a data frame.
 */
export class Column<WrappedElement>{
    /**
     * The name of the column.
     */
    name: Swift.String
    /**
     * The number of elements in the collection.
     */
    count: Swift.Int
    /**
     * The number of missing elements in the column.
     */
    missingCount: Swift.Int
    /**
     * The underlying type of the column’s elements.
     */
    wrappedElementType: Any.Type
    /**
     * A prototype that creates type-erased columns with the same underlying type as the column slice.
     */
    prototype: TabularData.AnyColumnPrototype
    /**
     * Creates a new instance by decoding from the given decoder.
     * @paramLabel name
     * @paramLabel capacity
     */
    constructor<WrappedElement>(name: Swift.String, capacity: Swift.Int);
    /**
     * Creates a new instance by decoding from the given decoder.
     * @paramLabel _
     * @paramLabel capacity
     */
    constructor<WrappedElement>(param1: TabularData.ColumnID<WrappedElement>, capacity: Swift.Int);
    /**
     * Creates a new instance by decoding from the given decoder.
     * @paramLabel name
     * @paramLabel contents
     */
    constructor<WrappedElement, S>(name: Swift.String, contents: S);
    /**
     * Creates a new instance by decoding from the given decoder.
     * @paramLabel name
     * @paramLabel contents
     */
    constructor<WrappedElement = S.Element, S>(name: Swift.String, contents: S);
    /**
     * Creates a new instance by decoding from the given decoder.
     * @paramLabel _
     * @paramLabel contents
     */
    constructor<WrappedElement, S>(param1: TabularData.ColumnID<S.Element>, contents: S);
    /**
     * Creates a new instance by decoding from the given decoder.
     * @paramLabel _
     * @paramLabel contents
     */
    constructor<WrappedElement = S.Element, S>(param1: TabularData.ColumnID<S.Element>, contents: S);
    /**
     * Creates a new instance by decoding from the given decoder.
     * @paramLabel _
     */
    constructor<WrappedElement>(param1: TabularData.ColumnSlice<WrappedElement>);
    /**
     * Appends an optional value to the column.
     * @paramLabel _
     */
    append<WrappedElement>(param1: WrappedElement): void;
    /**
     * Appends an optional value to the column.
     * @paramLabel _
     */
    append<WrappedElement>(param1: WrappedElement): void;
    /**
     * Appends an optional value to the column.
     * @paramLabel contentsOf
     */
    append<WrappedElement, S>(contentsOf: S): void;
    /**
     * Appends an optional value to the column.
     * @paramLabel contentsOf
     */
    append<WrappedElement = S.Element, S>(contentsOf: S): void;
    /**
     * Removes an element from the column.
     * @paramLabel at
     */
    remove<WrappedElement>(at: Swift.Int): void;
    /**
     * @paramLabel _
     */
    map<WrappedElement, T>(param1: (param0: (WrappedElement))=> T): TabularData.Column<T>;
    /**
     * @paramLabel _
     */
    mapNonNil<WrappedElement, T>(param1: (param0: (WrappedElement))=> T): TabularData.Column<T>;
    /**
     * Applies a transformation to every element in the column.
     * @paramLabel _
     */
    transform<WrappedElement>(param1: (param0: (WrappedElement))=> WrappedElement): void;
    /**
     * Applies a transformation to every element in the column.
     * @paramLabel _
     */
    transform<WrappedElement>(param1: (param0: (WrappedElement))=> WrappedElement): void;
    /**
     * Generates a slice that contains the elements that satisfy a predicate.
     * @paramLabel _
     */
    filter<WrappedElement>(param1: (param0: (WrappedElement))=> Swift.Bool): TabularData.DiscontiguousColumnSlice<WrappedElement>;
    /**
     * Generates a type-erased copy of the column.
     */
    eraseToAnyColumn<WrappedElement>(): TabularData.AnyColumn;
    /**
     * Generates a categorical summary of the column’s elements.
     */
    summary<WrappedElement>(): TabularData.CategoricalSummary<WrappedElement>;
    /**
     * The index of the initial element in the column.
     */
    startIndex: Swift.Int
    /**
     * The index of the final element in the column.
     */
    endIndex: Swift.Int
    /**
     * Returns an index that is the specified distance from the given index,
 
unless that distance is beyond a given limiting index.
     * @paramLabel after
     */
    index<WrappedElement>(after: Swift.Int): Swift.Int;
    /**
     * Returns an index that is the specified distance from the given index,
 
unless that distance is beyond a given limiting index.
     * @paramLabel before
     */
    index<WrappedElement>(before: Swift.Int): Swift.Int;
    /**
     * @paramLabel _
     */
    withContiguousStorageIfAvailable<WrappedElement, R>(param1: (param0: (Swift.UnsafeBufferPointer))=> R): R;
    /**
     * @paramLabel _
     */
    withContiguousMutableStorageIfAvailable<WrappedElement, R>(param1: (param0: (Swift.UnsafeMutableBufferPointer))=> R): R;
    /**
     * @paramLabel _
     */
    withContiguousStorageIfAvailable<WrappedElement, R>(param1: (param0: (Swift.UnsafeBufferPointer<WrappedElement>))=> R): R;
    /**
     * @paramLabel _
     */
    withContiguousMutableStorageIfAvailable<WrappedElement, R>(param1: (param0: (Swift.UnsafeMutableBufferPointer<WrappedElement>))=> R): R;
    /**
     * Generates a discontiguous slice that contains unique elements.
     */
    distinct<WrappedElement>(): TabularData.DiscontiguousColumnSlice<WrappedElement>;
    /**
     * Hashes the essential components of this value by feeding them into the
 
given hasher.
     * @paramLabel into
     */
    hash<WrappedElement>(into: Swift.Hasher): void;
    /**
     * The hash value.
     */
    hashValue: Swift.Int
    /**
     * Encodes this value into the given encoder.
     * @paramLabel to
     */
    encode<WrappedElement>(to: Swift.Encoder): void;
    /**
     * Creates a new instance by decoding from the given decoder.
     * @paramLabel from
     */
    constructor<WrappedElement>(from: Swift.Decoder);
    /**
     * @paramLabel _
     * @paramLabel using
     */
    decoded<WrappedElement = Decoder.Input, T, Decoder>(param1: T, using: Decoder): TabularData.Column<T>;
    /**
     * @paramLabel using
     */
    encoded<WrappedElement, Encoder>(using: Encoder): TabularData.Column<Encoder.Output>;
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
     * Returns the sum of the column’s elements, ignoring missing elements.
     */
    sum<WrappedElement>(): WrappedElement;
    /**
     * Returns the mean average of the floating-point column’s elements, ignoring missing elements.
     */
    mean<WrappedElement>(): WrappedElement;
    /**
     * Returns the standard deviation of the floating-point column’s elements, ignoring missing elements.
     * @paramLabel deltaDegreesOfFreedom
     */
    standardDeviation<WrappedElement>(deltaDegreesOfFreedom: Swift.Int): WrappedElement;
    /**
     * Returns the mean average of the floating-point column’s elements, ignoring missing elements.
     */
    mean<WrappedElement>(): Swift.Double;
    /**
     * Returns the standard deviation of the floating-point column’s elements, ignoring missing elements.
     * @paramLabel deltaDegreesOfFreedom
     */
    standardDeviation<WrappedElement>(deltaDegreesOfFreedom: Swift.Int): Swift.Double;
    /**
     * A text representation of the column.
     */
    description: Swift.String
    /**
     * A text representation of the column suitable for debugging.
     */
    debugDescription: Swift.String
    /**
     * A mirror that reflects the column.
     */
    customMirror: Swift.Mirror
    /**
     * Generates a numeric summary of the floating-point column’s elements.
     */
    numericSummary<WrappedElement>(): TabularData.NumericSummary<WrappedElement>;
    /**
     * Generates a numeric summary of the floating-point column’s elements.
     */
    numericSummary<WrappedElement>(): TabularData.NumericSummary<Swift.Double>;
}