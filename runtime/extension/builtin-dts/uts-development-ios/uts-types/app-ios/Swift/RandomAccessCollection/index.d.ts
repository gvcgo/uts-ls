import * as Swift from 'Swift';
import * as Self from 'Self';

export interface RandomAccessCollection<RandomAccessCollection, Self.Indices, Self.SubSequence> extends BidirectionalCollection, Collection, Sequence{
    /**
     * The indices that are valid for subscripting the collection, in ascending
 
order.
     */
    indices: Self.Indices
    startIndex: Self.Index
    endIndex: Self.Index
    /**
     * Returns the position immediately before the given index.
     * @paramLabel before
     */
    index<RandomAccessCollection>(before: Self.Index): Self.Index;
    /**
     * Replaces the given index with its predecessor.
     * @paramLabel before
     */
    formIndex<RandomAccessCollection>(before: Self.Index): void;
    /**
     * Returns the position immediately before the given index.
     * @paramLabel after
     */
    index<RandomAccessCollection>(after: Self.Index): Self.Index;
    /**
     * Replaces the given index with its predecessor.
     * @paramLabel after
     */
    formIndex<RandomAccessCollection>(after: Self.Index): void;
    /**
     * Returns the position immediately before the given index.
     * @paramLabel _
     * @paramLabel offsetBy
     */
    index<RandomAccessCollection>(param1: Self.Index, offsetBy: Swift.Int): Self.Index;
    /**
     * Returns the position immediately before the given index.
     * @paramLabel _
     * @paramLabel offsetBy
     * @paramLabel limitedBy
     */
    index<RandomAccessCollection>(param1: Self.Index, offsetBy: Swift.Int, limitedBy: Self.Index): Self.Index;
    /**
     * Returns the distance between two indices.
     * @paramLabel from
     * @paramLabel to
     */
    distance<RandomAccessCollection>(from: Self.Index, to: Self.Index): Swift.Int;
    /**
     * Returns the position immediately before the given index.
     * @paramLabel _
     * @paramLabel offsetBy
     * @paramLabel limitedBy
     */
    index<RandomAccessCollection>(param1: Self.Index, offsetBy: Swift.Int, limitedBy: Self.Index): Self.Index;
    /**
     * The indices that are valid for subscripting the collection, in ascending
 
order.
     */
    indices: Swift.Range<Self.Index>
    /**
     * Returns the position immediately before the given index.
     * @paramLabel after
     */
    index<RandomAccessCollection, Self.Index>(after: Self.Index): Self.Index;
    /**
     * Returns the position immediately before the given index.
     * @paramLabel before
     */
    index<RandomAccessCollection, Self.Index>(before: Self.Index): Self.Index;
    /**
     * Returns the position immediately before the given index.
     * @paramLabel _
     * @paramLabel offsetBy
     */
    index<RandomAccessCollection, Self.Index>(param1: Self.Index, offsetBy: Self.Index.Stride): Self.Index;
    /**
     * Returns the distance between two indices.
     * @paramLabel from
     * @paramLabel to
     */
    distance<RandomAccessCollection, Self.Index>(from: Self.Index, to: Self.Index): Self.Index.Stride;
}