import * as TabularData from 'TabularData';
import * as Any from 'Any';
import * as Swift from 'Swift';

/**
 * A type-erased column slice.
 */
export class AnyColumnSlice{
    /**
     * The name of the slice’s parent column.
     */
    name: Swift.String
    /**
     * The underlying type of the column’s elements.
     */
    wrappedElementType: Any.Type
    /**
     * The number of elements in the collection.
     */
    count: Swift.Int
    /**
     * The number of missing elements in the column slice.
     */
    missingCount: Swift.Int
    /**
     * @paramLabel _
     */
    assumingType<T>(param1: T): TabularData.DiscontiguousColumnSlice<T>;
    /**
     * Returns a Boolean that indicates whether the element at the index is missing.
     * @paramLabel at
     */
    isNil(at: Swift.Int): Swift.Bool;
    /**
     * The hash value.
     */
    hashValue: Swift.Int
    /**
     * Generates a categorical summary of the column slice’s elements.
     */
    summary(): TabularData.AnyCategoricalSummary;
    /**
     * The index of the initial element in the column slice.
     */
    startIndex: Swift.Int
    /**
     * The index of the final element in the column slice.
     */
    endIndex: Swift.Int
    /**
     * Returns the index immediately before an element index.
     * @paramLabel after
     */
    index(after: Swift.Int): Swift.Int;
    /**
     * Returns the index immediately before an element index.
     * @paramLabel before
     */
    index(before: Swift.Int): Swift.Int;
    /**
     * Hashes the essential components of the column slice by feeding them into a hasher.
     * @paramLabel into
     */
    hash(into: Swift.Hasher): void;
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
     * Generates a column slice that contains unique elements.
     */
    distinct(): TabularData.AnyColumnSlice;
}