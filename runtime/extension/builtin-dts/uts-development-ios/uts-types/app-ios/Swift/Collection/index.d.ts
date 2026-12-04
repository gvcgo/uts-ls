import * as Swift from 'Swift';
import * as Self from 'Self';

export interface Collection<Collection, Self.Index, Self.Indices, Self.SubSequence> extends Sequence{
    /**
     * The position of the first element in a nonempty collection.
     */
    startIndex: Self.Index
    /**
     * The collection’s “past the end” position—that is, the position one
 
greater than the last valid subscript argument.
     */
    endIndex: Self.Index
    /**
     * Returns an iterator over the elements of the collection.
     */
    makeIterator<Collection>(): Self.Iterator;
    /**
     * The indices that are valid for subscripting the collection, in ascending
 
order.
     */
    indices: Self.Indices
    /**
     * A Boolean value indicating whether the collection is empty.
     */
    isEmpty: Swift.Bool
    /**
     * The number of elements in the collection.
     */
    count: Swift.Int
    /**
     * Returns the first index where the specified value appears in the
 
collection.
     * @paramLabel _
     * @paramLabel offsetBy
     */
    index<Collection>(param1: Self.Index, offsetBy: Swift.Int): Self.Index;
    /**
     * Returns the first index where the specified value appears in the
 
collection.
     * @paramLabel _
     * @paramLabel offsetBy
     * @paramLabel limitedBy
     */
    index<Collection>(param1: Self.Index, offsetBy: Swift.Int, limitedBy: Self.Index): Self.Index;
    /**
     * Returns the distance between two indices.
     * @paramLabel from
     * @paramLabel to
     */
    distance<Collection>(from: Self.Index, to: Self.Index): Swift.Int;
    /**
     * Returns the first index where the specified value appears in the
 
collection.
     * @paramLabel after
     */
    index<Collection>(after: Self.Index): Self.Index;
    /**
     * Replaces the given index with its successor.
     * @paramLabel after
     */
    formIndex<Collection>(after: Self.Index): void;
    /**
     * Replaces the given index with its successor.
     * @paramLabel after
     */
    formIndex<Collection>(after: Self.Index): void;
    /**
     * Returns the first index where the specified value appears in the
 
collection.
     * @paramLabel _
     * @paramLabel offsetBy
     */
    index<Collection>(param1: Self.Index, offsetBy: Swift.Int): Self.Index;
    /**
     * Returns the first index where the specified value appears in the
 
collection.
     * @paramLabel _
     * @paramLabel offsetBy
     * @paramLabel limitedBy
     */
    index<Collection>(param1: Self.Index, offsetBy: Swift.Int, limitedBy: Self.Index): Self.Index;
    /**
     * Replaces the given index with its successor.
     * @paramLabel _
     * @paramLabel offsetBy
     */
    formIndex<Collection>(param1: Self.Index, offsetBy: Swift.Int): void;
    /**
     * Replaces the given index with its successor.
     * @paramLabel _
     * @paramLabel offsetBy
     * @paramLabel limitedBy
     */
    formIndex<Collection>(param1: Self.Index, offsetBy: Swift.Int, limitedBy: Self.Index): Swift.Bool;
    /**
     * Returns the distance between two indices.
     * @paramLabel from
     * @paramLabel to
     */
    distance<Collection>(from: Self.Index, to: Self.Index): Swift.Int;
    /**
     * Returns a random element of the collection.
     * @paramLabel using
     */
    randomElement<Collection, T>(using: T): Self.Element;
    /**
     * Returns a random element of the collection.
     */
    randomElement<Collection>(): Self.Element;
    /**
     * Returns an iterator over the elements of the collection.
     */
    makeIterator<Collection>(): Swift.IndexingIterator<Collection>;
    /**
     * Removes and returns the first element of the collection.
     */
    popFirst<Collection = Self.SubSequence>(): Self.Element;
    /**
     * A Boolean value indicating whether the collection is empty.
     */
    isEmpty: Swift.Bool
    /**
     * The first element of the collection.
     */
    first: Self.Element
    underestimatedCount: Swift.Int
    /**
     * The number of elements in the collection.
     */
    count: Swift.Int
    /**
     * @paramLabel _
     */
    map<Collection, T>(param1: (param0: (Self.Element))=> T): T[];
    /**
     * Returns a subsequence containing all but the given number of initial
 
elements.
     * @paramLabel _
     */
    dropFirst<Collection>(param1: Swift.Int): Self.SubSequence;
    /**
     * Returns a subsequence containing all but the specified number of final
 
elements.
     * @paramLabel _
     */
    dropLast<Collection>(param1: Swift.Int): Self.SubSequence;
    /**
     * Returns a subsequence by skipping elements while 
 returns
 
 and returning the remaining elements.
     * @paramLabel while
     */
    drop<Collection>(_while: (param0: (Self.Element))=> Swift.Bool): Self.SubSequence;
    /**
     * Returns a subsequence containing the initial elements until 
 
returns 
 and skipping the remaining elements.
     * @paramLabel _
     */
    prefix<Collection>(param1: Swift.Int): Self.SubSequence;
    /**
     * Returns a subsequence containing the initial elements until 
 
returns 
 and skipping the remaining elements.
     * @paramLabel while
     */
    prefix<Collection>(_while: (param0: (Self.Element))=> Swift.Bool): Self.SubSequence;
    /**
     * Returns a subsequence from the specified position to the end of the
 
collection.
     * @paramLabel _
     */
    suffix<Collection>(param1: Swift.Int): Self.SubSequence;
    /**
     * Returns a subsequence containing the initial elements until 
 
returns 
 and skipping the remaining elements.
     * @paramLabel upTo
     */
    prefix<Collection>(upTo: Self.Index): Self.SubSequence;
    /**
     * Returns a subsequence from the specified position to the end of the
 
collection.
     * @paramLabel from
     */
    suffix<Collection>(from: Self.Index): Self.SubSequence;
    /**
     * Returns a subsequence containing the initial elements until 
 
returns 
 and skipping the remaining elements.
     * @paramLabel through
     */
    prefix<Collection>(through: Self.Index): Self.SubSequence;
    /**
     * Returns the longest possible subsequences of the collection, in order,
 
around elements equal to the given element.
     * @paramLabel maxSplits
     * @paramLabel omittingEmptySubsequences
     * @paramLabel whereSeparator
     */
    split<Collection>(maxSplits: Swift.Int, omittingEmptySubsequences: Swift.Bool, whereSeparator: (param0: (Self.Element))=> Swift.Bool): Self.SubSequence[];
    /**
     * Returns the longest possible subsequences of the collection, in order,
 
around elements equal to the given element.
     * @paramLabel separator
     * @paramLabel maxSplits
     * @paramLabel omittingEmptySubsequences
     */
    split<Collection, Self.Element>(separator: Self.Element, maxSplits: Swift.Int, omittingEmptySubsequences: Swift.Bool): Self.SubSequence[];
    /**
     * Removes the specified number of elements from the beginning of the
 
collection.
     */
    removeFirst<Collection = Self.SubSequence>(): Self.Element;
    /**
     * Removes the specified number of elements from the beginning of the
 
collection.
     * @paramLabel _
     */
    removeFirst<Collection = Self.SubSequence>(param1: Swift.Int): void;
    /**
     * Returns the first index in which an element of the collection satisfies
 
the given predicate.
     * @paramLabel of
     */
    firstIndex<Collection, Self.Element>(of: Self.Element): Self.Index;
    /**
     * Returns the first index in which an element of the collection satisfies
 
the given predicate.
     * @paramLabel where
     */
    firstIndex<Collection>(where: (param0: (Self.Element))=> Swift.Bool): Self.Index;
    /**
     * The indices that are valid for subscripting the collection, in ascending
 
order.
     */
    indices: Swift.DefaultIndices<Collection>
    /**
     * Returns the first index where the specified value appears in the
 
collection.
     * @paramLabel of
     */
    index<Collection, Self.Element>(of: Self.Element): Self.Index;
}