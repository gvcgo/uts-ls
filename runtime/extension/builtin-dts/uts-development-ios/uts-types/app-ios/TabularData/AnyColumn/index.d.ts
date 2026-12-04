import * as Combine from 'Combine';
import * as TabularData from 'TabularData';
import * as Any from 'Any';
import * as Swift from 'Swift';

/**
 * A type-erased column.
 */
export class AnyColumn{
    /**
     * The name of the column.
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
     * The number of elements in the collection.
     */
    count: Swift.Int
    /**
     * The number of missing elements in the column.
     */
    missingCount: Swift.Int
    /**
     * @paramLabel _
     */
    assumingType<T>(param1: T): TabularData.Column<T>;
    /**
     * Returns a Boolean that indicates whether the element at the index is missing.
     * @paramLabel at
     */
    isNil(at: Swift.Int): Swift.Bool;
    /**
     * Appends the contents of a column slice to the column.
     * @paramLabel _
     */
    append(param1: any): void;
    /**
     * Appends the contents of a column slice to the column.
     * @paramLabel contentsOf
     */
    append(contentsOf: TabularData.AnyColumn): void;
    /**
     * Appends the contents of a column slice to the column.
     * @paramLabel contentsOf
     */
    append(contentsOf: TabularData.AnyColumnSlice): void;
    /**
     * Removes an element from the column.
     * @paramLabel at
     */
    remove(at: Swift.Int): void;
    /**
     * The hash value.
     */
    hashValue: Swift.Int
    /**
     * @paramLabel _
     * @paramLabel using
     */
    decoded<T, Decoder>(param1: T, using: Decoder): TabularData.AnyColumn;
    /**
     * @paramLabel _
     * @paramLabel using
     */
    decode<T, Decoder>(param1: T, using: Decoder): void;
    /**
     * @paramLabel _
     * @paramLabel using
     */
    encoded<T, Encoder>(param1: T, using: Encoder): TabularData.AnyColumn;
    /**
     * @paramLabel _
     * @paramLabel using
     */
    encode<T, Encoder>(param1: T, using: Encoder): void;
    /**
     * The index of the initial element in the column.
     */
    startIndex: Swift.Int
    /**
     * The index of the final element in the column.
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
     * Hashes the essential components of the column by feeding them into a hasher.
     * @paramLabel into
     */
    hash(into: Swift.Hasher): void;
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
     * Generates a column slice that contains unique elements.
     */
    distinct(): TabularData.AnyColumnSlice;
}