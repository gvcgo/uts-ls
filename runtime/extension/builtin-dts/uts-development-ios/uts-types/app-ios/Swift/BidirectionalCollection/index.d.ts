import * as C from 'C';
import * as Swift from 'Swift';
import * as Self from 'Self';

export interface BidirectionalCollection<BidirectionalCollection, Self.Indices, Self.SubSequence> extends Collection, Sequence{
    /**
     * Returns the position immediately before the given index.
     * @paramLabel before
     */
    index<BidirectionalCollection>(before: Self.Index): Self.Index;
    /**
     * Replaces the given index with its predecessor.
     * @paramLabel before
     */
    formIndex<BidirectionalCollection>(before: Self.Index): void;
    /**
     * Returns the position immediately before the given index.
     * @paramLabel after
     */
    index<BidirectionalCollection>(after: Self.Index): Self.Index;
    /**
     * Replaces the given index with its predecessor.
     * @paramLabel after
     */
    formIndex<BidirectionalCollection>(after: Self.Index): void;
    /**
     * Returns the position immediately before the given index.
     * @paramLabel _
     * @paramLabel offsetBy
     */
    index<BidirectionalCollection>(param1: Self.Index, offsetBy: Swift.Int): Self.Index;
    /**
     * Returns the position immediately before the given index.
     * @paramLabel _
     * @paramLabel offsetBy
     * @paramLabel limitedBy
     */
    index<BidirectionalCollection>(param1: Self.Index, offsetBy: Swift.Int, limitedBy: Self.Index): Self.Index;
    /**
     * Returns the distance between two indices.
     * @paramLabel from
     * @paramLabel to
     */
    distance<BidirectionalCollection>(from: Self.Index, to: Self.Index): Swift.Int;
    /**
     * The indices that are valid for subscripting the collection, in ascending
 
order.
     */
    indices: Self.Indices
    startIndex: Self.Index
    endIndex: Self.Index
    /**
     * Replaces the given index with its predecessor.
     * @paramLabel before
     */
    formIndex<BidirectionalCollection>(before: Self.Index): void;
    /**
     * Returns the position immediately before the given index.
     * @paramLabel _
     * @paramLabel offsetBy
     */
    index<BidirectionalCollection>(param1: Self.Index, offsetBy: Swift.Int): Self.Index;
    /**
     * Returns the position immediately before the given index.
     * @paramLabel _
     * @paramLabel offsetBy
     * @paramLabel limitedBy
     */
    index<BidirectionalCollection>(param1: Self.Index, offsetBy: Swift.Int, limitedBy: Self.Index): Self.Index;
    /**
     * Returns the distance between two indices.
     * @paramLabel from
     * @paramLabel to
     */
    distance<BidirectionalCollection>(from: Self.Index, to: Self.Index): Swift.Int;
    /**
     * Removes and returns the last element of the collection.
     */
    popLast<BidirectionalCollection = Self.SubSequence>(): Self.Element;
    /**
     * Removes the given number of elements from the end of the collection.
     */
    removeLast<BidirectionalCollection = Self.SubSequence>(): Self.Element;
    /**
     * Removes the given number of elements from the end of the collection.
     * @paramLabel _
     */
    removeLast<BidirectionalCollection = Self.SubSequence>(param1: Swift.Int): void;
    /**
     * Returns a subsequence containing all but the specified number of final
 
elements.
     * @paramLabel _
     */
    dropLast<BidirectionalCollection>(param1: Swift.Int): Self.SubSequence;
    /**
     * Returns a subsequence, up to the given maximum length, containing the
 
final elements of the collection.
     * @paramLabel _
     */
    suffix<BidirectionalCollection>(param1: Swift.Int): Self.SubSequence;
    /**
     * The last element of the collection.
     */
    last: Self.Element
    /**
     * Returns the last element of the sequence that satisfies the given
 
predicate.
     * @paramLabel where
     */
    last<BidirectionalCollection>(where: (param0: (Self.Element))=> Swift.Bool): Self.Element;
    /**
     * Returns the index of the last element in the collection that matches the
 
given predicate.
     * @paramLabel where
     */
    lastIndex<BidirectionalCollection>(where: (param0: (Self.Element))=> Swift.Bool): Self.Index;
    /**
     * Returns the index of the last element in the collection that matches the
 
given predicate.
     * @paramLabel of
     */
    lastIndex<BidirectionalCollection, Self.Element>(of: Self.Element): Self.Index;
    /**
     * Returns a view presenting the elements of the collection in reverse
 
order.
     */
    reversed<BidirectionalCollection>(): Swift.ReversedCollection<BidirectionalCollection>;
    /**
     * Returns a new string by concatenating the elements of the sequence,
 
adding the given separator between each element.
     * @paramLabel separator
     */
    joined<BidirectionalCollection>(separator: Swift.String): Swift.String;
    /**
     * @paramLabel from
     * @paramLabel by
     */
    difference<BidirectionalCollection, C>(from: C, by: (param0: [C.Element, Self.Element])=> Swift.Bool): Swift.CollectionDifference<Self.Element>;
    /**
     * @paramLabel from
     */
    difference<BidirectionalCollection, C, Self.Element>(from: C): Swift.CollectionDifference<Self.Element>;
}