import * as Swift from 'Swift';
import * as Self from 'Self';

export interface MutableCollection<MutableCollection, Self.SubSequence> extends Collection, Sequence{
    /**
     * Reorders the elements of the collection such that all the elements
 
that match the given predicate are after all the elements that don’t
 
match.
     * @paramLabel by
     */
    partition<MutableCollection>(by: (param0: (Self.Element))=> Swift.Bool): Self.Index;
    /**
     * Exchanges the values at the specified indices of the collection.
     * @paramLabel _
     * @paramLabel _
     */
    swapAt<MutableCollection>(param1: Self.Index, param2: Self.Index): void;
    /**
     * @paramLabel _
     */
    withContiguousMutableStorageIfAvailable<MutableCollection, R>(param1: (param0: (Swift.UnsafeMutableBufferPointer<Self.Element>))=> R): R;
    /**
     * Reorders the elements of the collection such that all the elements
 
that match the given predicate are after all the elements that don’t
 
match.
     * @paramLabel by
     */
    partition<MutableCollection>(by: (param0: (Self.Element))=> Swift.Bool): Self.Index;
    /**
     * Reorders the elements of the collection such that all the elements
 
that match the given predicate are after all the elements that don’t
 
match.
     * @paramLabel by
     */
    partition<MutableCollection>(by: (param0: (Self.Element))=> Swift.Bool): Self.Index;
    /**
     * Shuffles the collection in place.
     * @paramLabel using
     */
    shuffle<MutableCollection, T>(using: T): void;
    /**
     * Shuffles the collection in place.
     */
    shuffle<MutableCollection>(): void;
    /**
     * @paramLabel _
     */
    withContiguousMutableStorageIfAvailable<MutableCollection, R>(param1: (param0: (Swift.UnsafeMutableBufferPointer<Self.Element>))=> R): R;
    /**
     * Exchanges the values at the specified indices of the collection.
     * @paramLabel _
     * @paramLabel _
     */
    swapAt<MutableCollection>(param1: Self.Index, param2: Self.Index): void;
    /**
     * Reverses the elements of the collection in place.
     */
    reverse<MutableCollection>(): void;
    /**
     * Sorts the collection in place, using the given predicate as the
 
comparison between elements.
     */
    sort<MutableCollection, Self.Element>(): void;
    /**
     * Sorts the collection in place, using the given predicate as the
 
comparison between elements.
     * @paramLabel by
     */
    sort<MutableCollection>(by: (param0: [Self.Element, Self.Element])=> Swift.Bool): void;
}