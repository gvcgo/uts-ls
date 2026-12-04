import * as Base from 'Base';
import * as Swift from 'Swift';

/**
 * A view into a subsequence of elements of another collection.
 */
export class Slice<Base>{
    /**
     * Creates a new collection containing the specified number of a single,
 
repeated value.
     * @paramLabel base
     * @paramLabel bounds
     */
    constructor<Base>(base: Base, bounds: Swift.Range<Base.Index>);
    /**
     * The underlying collection of the slice.
     */
    base: Base
    /**
     * The position of the first element in a nonempty collection.
     */
    startIndex: Base.Index
    /**
     * The collection’s “past the end” position—that is, the position one
 
greater than the last valid subscript argument.
     */
    endIndex: Base.Index
    /**
     * The indices that are valid for subscripting the collection, in ascending
 
order.
     */
    indices: Base.Indices
    /**
     * Returns the first index where the specified value appears in the
 
collection.
     * @paramLabel after
     */
    index<Base>(after: Base.Index): Base.Index;
    /**
     * Replaces the given index with its successor.
     * @paramLabel after
     */
    formIndex<Base>(after: Base.Index): void;
    /**
     * Returns the first index where the specified value appears in the
 
collection.
     * @paramLabel _
     * @paramLabel offsetBy
     */
    index<Base>(param1: Base.Index, offsetBy: Swift.Int): Base.Index;
    /**
     * Returns the first index where the specified value appears in the
 
collection.
     * @paramLabel _
     * @paramLabel offsetBy
     * @paramLabel limitedBy
     */
    index<Base>(param1: Base.Index, offsetBy: Swift.Int, limitedBy: Base.Index): Base.Index;
    /**
     * Returns the distance between two indices.
     * @paramLabel from
     * @paramLabel to
     */
    distance<Base>(from: Base.Index, to: Base.Index): Swift.Int;
    /**
     * @paramLabel _
     */
    withContiguousStorageIfAvailable<Base, R>(param1: (param0: (Swift.UnsafeBufferPointer<Base.Element>))=> R): R;
    /**
     * Returns the first index where the specified value appears in the
 
collection.
     * @paramLabel before
     */
    index<Base>(before: Base.Index): Base.Index;
    /**
     * Replaces the given index with its successor.
     * @paramLabel before
     */
    formIndex<Base>(before: Base.Index): void;
    /**
     * @paramLabel _
     */
    withContiguousMutableStorageIfAvailable<Base, R>(param1: (param0: (Swift.UnsafeMutableBufferPointer<Base.Element>))=> R): R;
    /**
     * Creates a new collection containing the specified number of a single,
 
repeated value.
     */
    constructor<Base>();
    /**
     * Creates a new collection containing the specified number of a single,
 
repeated value.
     * @paramLabel repeating
     * @paramLabel count
     */
    constructor<Base>(repeating: Base.Element, count: Swift.Int);
    /**
     * Creates a new collection containing the specified number of a single,
 
repeated value.
     * @paramLabel _
     */
    constructor<Base, S>(param1: S);
    /**
     * @paramLabel _
     * @paramLabel with
     */
    replaceSubrange<Base, C>(param1: Swift.Range<Base.Index>, _with: C): void;
    /**
     * Inserts a new element into the collection at the specified position.
     * @paramLabel _
     * @paramLabel at
     */
    insert<Base>(param1: Base.Element, at: Base.Index): void;
    /**
     * Inserts a new element into the collection at the specified position.
     * @paramLabel contentsOf
     * @paramLabel at
     */
    insert<Base, S>(contentsOf: S, at: Base.Index): void;
    /**
     * Removes and returns the element at the specified position.
     * @paramLabel at
     */
    remove<Base>(at: Base.Index): Base.Element;
    /**
     * Removes the elements in the specified subrange from the collection.
     * @paramLabel _
     */
    removeSubrange<Base>(param1: Swift.Range<Base.Index>): void;
    /**
     * @paramLabel _
     * @paramLabel with
     */
    replaceSubrange<Base, C>(param1: Swift.Range<Base.Index>, _with: C): void;
    /**
     * Inserts a new element into the collection at the specified position.
     * @paramLabel _
     * @paramLabel at
     */
    insert<Base>(param1: Base.Element, at: Base.Index): void;
    /**
     * Inserts a new element into the collection at the specified position.
     * @paramLabel contentsOf
     * @paramLabel at
     */
    insert<Base, S>(contentsOf: S, at: Base.Index): void;
    /**
     * Removes and returns the element at the specified position.
     * @paramLabel at
     */
    remove<Base>(at: Base.Index): Base.Element;
    /**
     * Removes the elements in the specified subrange from the collection.
     * @paramLabel _
     */
    removeSubrange<Base>(param1: Swift.Range<Base.Index>): void;
}