import * as Self from 'Self';
import * as Swift from 'Swift';

export interface RangeReplaceableCollection<RangeReplaceableCollection, Self.SubSequence> extends Collection, Sequence{
    /**
     * Creates a new collection containing the specified number of a single,
 
repeated value.
     */
    constructor<RangeReplaceableCollection>();
    /**
     * @paramLabel _
     * @paramLabel with
     */
    replaceSubrange<RangeReplaceableCollection, C>(param1: Swift.Range<Self.Index>, _with: C): void;
    /**
     * Prepares the collection to store the specified number of elements, when
 
doing so is appropriate for the underlying type.
     * @paramLabel _
     */
    reserveCapacity<RangeReplaceableCollection>(param1: Swift.Int): void;
    /**
     * Creates a new collection containing the specified number of a single,
 
repeated value.
     * @paramLabel repeating
     * @paramLabel count
     */
    constructor<RangeReplaceableCollection>(repeating: Self.Element, count: Swift.Int);
    /**
     * Creates a new collection containing the specified number of a single,
 
repeated value.
     * @paramLabel _
     */
    constructor<RangeReplaceableCollection, S>(param1: S);
    /**
     * Adds an element to the end of the collection.
     * @paramLabel _
     */
    append<RangeReplaceableCollection>(param1: Self.Element): void;
    /**
     * Adds an element to the end of the collection.
     * @paramLabel contentsOf
     */
    append<RangeReplaceableCollection, S>(contentsOf: S): void;
    /**
     * Inserts a new element into the collection at the specified position.
     * @paramLabel _
     * @paramLabel at
     */
    insert<RangeReplaceableCollection>(param1: Self.Element, at: Self.Index): void;
    /**
     * Inserts a new element into the collection at the specified position.
     * @paramLabel contentsOf
     * @paramLabel at
     */
    insert<RangeReplaceableCollection, S>(contentsOf: S, at: Self.Index): void;
    /**
     * Removes all the elements at the specified offsets from the collection.
     * @paramLabel at
     */
    remove<RangeReplaceableCollection>(at: Self.Index): Self.Element;
    /**
     * Removes the specified subrange of elements from the collection.
     * @paramLabel _
     */
    removeSubrange<RangeReplaceableCollection>(param1: Swift.Range<Self.Index>): void;
    /**
     * Removes the specified number of elements from the beginning of the
 
collection.
     */
    removeFirst<RangeReplaceableCollection>(): Self.Element;
    /**
     * Removes the specified number of elements from the beginning of the
 
collection.
     * @paramLabel _
     */
    removeFirst<RangeReplaceableCollection>(param1: Swift.Int): void;
    /**
     * Removes all the elements that satisfy the given predicate.
     * @paramLabel keepingCapacity
     */
    removeAll<RangeReplaceableCollection>(keepingCapacity: Swift.Bool): void;
    /**
     * Removes all the elements that satisfy the given predicate.
     * @paramLabel where
     */
    removeAll<RangeReplaceableCollection>(where: (param0: (Self.Element))=> Swift.Bool): void;
    /**
     * Creates a new collection containing the specified number of a single,
 
repeated value.
     * @paramLabel repeating
     * @paramLabel count
     */
    constructor<RangeReplaceableCollection>(repeating: Self.Element, count: Swift.Int);
    /**
     * Creates a new collection containing the specified number of a single,
 
repeated value.
     * @paramLabel _
     */
    constructor<RangeReplaceableCollection, S>(param1: S);
    /**
     * Adds an element to the end of the collection.
     * @paramLabel _
     */
    append<RangeReplaceableCollection>(param1: Self.Element): void;
    /**
     * Adds an element to the end of the collection.
     * @paramLabel contentsOf
     */
    append<RangeReplaceableCollection, S>(contentsOf: S): void;
    /**
     * Inserts a new element into the collection at the specified position.
     * @paramLabel _
     * @paramLabel at
     */
    insert<RangeReplaceableCollection>(param1: Self.Element, at: Self.Index): void;
    /**
     * Inserts a new element into the collection at the specified position.
     * @paramLabel contentsOf
     * @paramLabel at
     */
    insert<RangeReplaceableCollection, C>(contentsOf: C, at: Self.Index): void;
    /**
     * Removes all the elements at the specified offsets from the collection.
     * @paramLabel at
     */
    remove<RangeReplaceableCollection>(at: Self.Index): Self.Element;
    /**
     * Removes the specified subrange of elements from the collection.
     * @paramLabel _
     */
    removeSubrange<RangeReplaceableCollection>(param1: Swift.Range<Self.Index>): void;
    /**
     * Removes the specified number of elements from the beginning of the
 
collection.
     * @paramLabel _
     */
    removeFirst<RangeReplaceableCollection>(param1: Swift.Int): void;
    /**
     * Removes the specified number of elements from the beginning of the
 
collection.
     */
    removeFirst<RangeReplaceableCollection>(): Self.Element;
    /**
     * Removes all the elements that satisfy the given predicate.
     * @paramLabel keepingCapacity
     */
    removeAll<RangeReplaceableCollection>(keepingCapacity: Swift.Bool): void;
    /**
     * Prepares the collection to store the specified number of elements, when
 
doing so is appropriate for the underlying type.
     * @paramLabel _
     */
    reserveCapacity<RangeReplaceableCollection>(param1: Swift.Int): void;
    /**
     * Removes the specified number of elements from the beginning of the
 
collection.
     */
    removeFirst<RangeReplaceableCollection = Self.SubSequence>(): Self.Element;
    /**
     * Removes the specified number of elements from the beginning of the
 
collection.
     * @paramLabel _
     */
    removeFirst<RangeReplaceableCollection = Self.SubSequence>(param1: Swift.Int): void;
    /**
     * @paramLabel _
     * @paramLabel with
     */
    replaceSubrange<RangeReplaceableCollection, C, R>(param1: R, _with: C): void;
    /**
     * Removes the specified subrange of elements from the collection.
     * @paramLabel _
     */
    removeSubrange<RangeReplaceableCollection, R>(param1: R): void;
    /**
     * Removes and returns the last element of the collection.
     */
    popLast<RangeReplaceableCollection>(): Self.Element;
    /**
     * Removes the specified number of elements from the end of the
 
collection.
     */
    removeLast<RangeReplaceableCollection>(): Self.Element;
    /**
     * Removes the specified number of elements from the end of the
 
collection.
     * @paramLabel _
     */
    removeLast<RangeReplaceableCollection>(param1: Swift.Int): void;
    /**
     * Removes and returns the last element of the collection.
     */
    popLast<RangeReplaceableCollection = Self.SubSequence>(): Self.Element;
    /**
     * Removes the specified number of elements from the end of the
 
collection.
     */
    removeLast<RangeReplaceableCollection = Self.SubSequence>(): Self.Element;
    /**
     * Removes the specified number of elements from the end of the
 
collection.
     * @paramLabel _
     */
    removeLast<RangeReplaceableCollection = Self.SubSequence>(param1: Swift.Int): void;
    /**
     * Returns a new collection of the same type containing, in order, the
 
elements of the original collection that satisfy the given predicate.
     * @paramLabel _
     */
    filter<RangeReplaceableCollection>(param1: (param0: (Self.Element))=> Swift.Bool): RangeReplaceableCollection;
    /**
     * Removes all the elements that satisfy the given predicate.
     * @paramLabel where
     */
    removeAll<RangeReplaceableCollection>(where: (param0: (Self.Element))=> Swift.Bool): void;
    /**
     * Removes all the elements that satisfy the given predicate.
     * @paramLabel where
     */
    removeAll<RangeReplaceableCollection>(where: (param0: (Self.Element))=> Swift.Bool): void;
    /**
     * Applies the given difference to this collection.
     * @paramLabel _
     */
    applying<RangeReplaceableCollection>(param1: Swift.CollectionDifference<Self.Element>): RangeReplaceableCollection;
}

export namespace RangeReplaceableCollection{
    
    
    
    
}