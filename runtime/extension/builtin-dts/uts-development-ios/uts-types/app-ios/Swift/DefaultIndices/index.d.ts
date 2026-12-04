import * as Swift from 'Swift';
import * as Elements from 'Elements';

/**
 * A collection of indices for an arbitrary collection
 */
export class DefaultIndices<Elements>{
    /**
     * The position of the first element in a nonempty collection.
     */
    startIndex: Elements.Index
    /**
     * The collection’s “past the end” position—that is, the position one
 
greater than the last valid subscript argument.
     */
    endIndex: Elements.Index
    /**
     * Returns the first index where the specified value appears in the
 
collection.
     * @paramLabel after
     */
    index<Elements>(after: Elements.Index): Elements.Index;
    /**
     * Replaces the given index with its successor.
     * @paramLabel after
     */
    formIndex<Elements>(after: Elements.Index): void;
    /**
     * The indices that are valid for subscripting the collection, in ascending
 
order.
     */
    indices: Swift.DefaultIndices<Elements>
    /**
     * Returns the first index where the specified value appears in the
 
collection.
     * @paramLabel _
     * @paramLabel offsetBy
     */
    index<Elements>(param1: Elements.Index, offsetBy: Swift.Int): Elements.Index;
    /**
     * Returns the first index where the specified value appears in the
 
collection.
     * @paramLabel _
     * @paramLabel offsetBy
     * @paramLabel limitedBy
     */
    index<Elements>(param1: Elements.Index, offsetBy: Swift.Int, limitedBy: Elements.Index): Elements.Index;
    /**
     * Returns the distance between two indices.
     * @paramLabel from
     * @paramLabel to
     */
    distance<Elements>(from: Elements.Index, to: Elements.Index): Swift.Int;
    /**
     * Returns the first index where the specified value appears in the
 
collection.
     * @paramLabel before
     */
    index<Elements>(before: Elements.Index): Elements.Index;
    /**
     * Replaces the given index with its successor.
     * @paramLabel before
     */
    formIndex<Elements>(before: Elements.Index): void;
}