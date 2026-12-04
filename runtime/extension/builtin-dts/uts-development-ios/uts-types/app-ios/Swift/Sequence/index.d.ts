import * as SegmentOfResult from 'SegmentOfResult';
import * as OtherSequence from 'OtherSequence';
import * as PossiblePrefix from 'PossiblePrefix';
import * as Swift from 'Swift';
import * as Self from 'Self';

export interface Sequence<Self.Iterator>{
    /**
     * Returns an iterator over the elements of this sequence.
     */
    makeIterator<Sequence>(): Self.Iterator;
    /**
     * A value less than or equal to the number of elements in the sequence,
 
calculated nondestructively.
     */
    underestimatedCount: Swift.Int
    /**
     * @paramLabel _
     */
    withContiguousStorageIfAvailable<Sequence, R>(param1: (param0: (Swift.UnsafeBufferPointer<Self.Element>))=> R): R;
    /**
     * Returns the elements of the sequence, shuffled.
     * @paramLabel using
     */
    shuffled<Sequence, T>(using: T): Self.Element[];
    /**
     * Returns the elements of the sequence, shuffled.
     */
    shuffled<Sequence>(): Self.Element[];
    /**
     * Returns a new string by concatenating the elements of the sequence,
 
adding the given separator between each element.
     */
    joined<Sequence, Self.Element>(): Swift.FlattenSequence<Sequence>;
    /**
     * Returns a new string by concatenating the elements of the sequence,
 
adding the given separator between each element.
     * @paramLabel separator
     */
    joined<Sequence, Separator, Self.Element>(separator: Separator): Swift.JoinedSequence<Sequence>;
    /**
     * A sequence containing the same elements as this sequence,
 
but on which some operations, such as 
 and 
, are
 
implemented lazily.
     */
    lazy: Swift.LazySequence<Sequence>
    /**
     * Returns an iterator over the elements of this sequence.
     */
    makeIterator<Sequence = Self.Iterator>(): Sequence;
    /**
     * @paramLabel _
     */
    map<Sequence, T>(param1: (param0: (Self.Element))=> T): T[];
    /**
     * Returns an array containing, in order, the elements of the sequence
 
that satisfy the given predicate.
     * @paramLabel _
     */
    filter<Sequence>(param1: (param0: (Self.Element))=> Swift.Bool): Self.Element[];
    /**
     * A value less than or equal to the number of elements in the sequence,
 
calculated nondestructively.
     */
    underestimatedCount: Swift.Int
    /**
     * Calls the given closure on each element in the sequence in the same order
 
as a 
-
 loop.
     * @paramLabel _
     */
    forEach<Sequence>(param1: (param0: (Self.Element))=> void): void;
    /**
     * Returns the first element of the sequence that satisfies the given
 
predicate.
     * @paramLabel where
     */
    first<Sequence>(where: (param0: (Self.Element))=> Swift.Bool): Self.Element;
    /**
     * Returns the longest possible subsequences of the sequence, in order,
 
around elements equal to the given element.
     * @paramLabel separator
     * @paramLabel maxSplits
     * @paramLabel omittingEmptySubsequences
     */
    split<Sequence, Self.Element>(separator: Self.Element, maxSplits: Swift.Int, omittingEmptySubsequences: Swift.Bool): Swift.ArraySlice<Self.Element>[];
    /**
     * Returns the longest possible subsequences of the sequence, in order,
 
around elements equal to the given element.
     * @paramLabel maxSplits
     * @paramLabel omittingEmptySubsequences
     * @paramLabel whereSeparator
     */
    split<Sequence>(maxSplits: Swift.Int, omittingEmptySubsequences: Swift.Bool, whereSeparator: (param0: (Self.Element))=> Swift.Bool): Swift.ArraySlice<Self.Element>[];
    /**
     * Returns a subsequence, up to the given maximum length, containing the
 
final elements of the sequence.
     * @paramLabel _
     */
    suffix<Sequence>(param1: Swift.Int): Self.Element[];
    /**
     * Returns a sequence containing all but the given number of initial
 
elements.
     * @paramLabel _
     */
    dropFirst<Sequence>(param1: Swift.Int): Swift.DropFirstSequence<Sequence>;
    /**
     * Returns a sequence containing all but the given number of final
 
elements.
     * @paramLabel _
     */
    dropLast<Sequence>(param1: Swift.Int): Self.Element[];
    /**
     * Returns a sequence by skipping the initial, consecutive elements that
 
satisfy the given predicate.
     * @paramLabel while
     */
    drop<Sequence>(_while: (param0: (Self.Element))=> Swift.Bool): Swift.DropWhileSequence<Sequence>;
    /**
     * Returns a sequence containing the initial, consecutive elements that
 
satisfy the given predicate.
     * @paramLabel _
     */
    prefix<Sequence>(param1: Swift.Int): Swift.PrefixSequence<Sequence>;
    /**
     * Returns a sequence containing the initial, consecutive elements that
 
satisfy the given predicate.
     * @paramLabel while
     */
    prefix<Sequence>(_while: (param0: (Self.Element))=> Swift.Bool): Self.Element[];
    /**
     * @paramLabel _
     */
    withContiguousStorageIfAvailable<Sequence, R>(param1: (param0: (Swift.UnsafeBufferPointer<Self.Element>))=> R): R;
    /**
     * Returns a sequence of pairs (
, 
), where 
 represents a
 
consecutive integer starting at zero and 
 represents an element of
 
the sequence.
     */
    enumerated<Sequence>(): Swift.EnumeratedSequence<Sequence>;
    /**
     * Returns the minimum element in the sequence, using the given predicate as
 
the comparison between elements.
     * @paramLabel by
     */
    min<Sequence>(by: (param0: [Self.Element, Self.Element])=> Swift.Bool): Self.Element;
    /**
     * Returns the maximum element in the sequence, using the given predicate
 
as the comparison between elements.
     * @paramLabel by
     */
    max<Sequence>(by: (param0: [Self.Element, Self.Element])=> Swift.Bool): Self.Element;
    /**
     * Returns the minimum element in the sequence, using the given predicate as
 
the comparison between elements.
     */
    min<Sequence, Self.Element>(): Self.Element;
    /**
     * Returns the maximum element in the sequence, using the given predicate
 
as the comparison between elements.
     */
    max<Sequence, Self.Element>(): Self.Element;
    /**
     * @paramLabel with
     * @paramLabel by
     */
    starts<Sequence, PossiblePrefix>(_with: PossiblePrefix, by: (param0: [Self.Element, PossiblePrefix.Element])=> Swift.Bool): Swift.Bool;
    /**
     * @paramLabel with
     */
    starts<Sequence, PossiblePrefix, Self.Element>(_with: PossiblePrefix): Swift.Bool;
    /**
     * @paramLabel _
     * @paramLabel by
     */
    elementsEqual<Sequence, OtherSequence>(param1: OtherSequence, by: (param0: [Self.Element, OtherSequence.Element])=> Swift.Bool): Swift.Bool;
    /**
     * @paramLabel _
     */
    elementsEqual<Sequence, OtherSequence, Self.Element>(param1: OtherSequence): Swift.Bool;
    /**
     * @paramLabel _
     * @paramLabel by
     */
    lexicographicallyPrecedes<Sequence, OtherSequence>(param1: OtherSequence, by: (param0: [Self.Element, Self.Element])=> Swift.Bool): Swift.Bool;
    /**
     * @paramLabel _
     */
    lexicographicallyPrecedes<Sequence, OtherSequence, Self.Element>(param1: OtherSequence): Swift.Bool;
    /**
     * Returns a Boolean value indicating whether the sequence contains an
 
element that satisfies the given predicate.
     * @paramLabel where
     */
    contains<Sequence>(where: (param0: (Self.Element))=> Swift.Bool): Swift.Bool;
    /**
     * Returns a Boolean value indicating whether every element of a sequence
 
satisfies a given predicate.
     * @paramLabel _
     */
    allSatisfy<Sequence>(param1: (param0: (Self.Element))=> Swift.Bool): Swift.Bool;
    /**
     * Returns a Boolean value indicating whether the sequence contains an
 
element that satisfies the given predicate.
     * @paramLabel _
     */
    contains<Sequence, Self.Element>(param1: Self.Element): Swift.Bool;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    reduce<Sequence, Result>(param1: Result, param2: (param0: [Result, Self.Element])=> Result): Result;
    /**
     * @paramLabel into
     * @paramLabel _
     */
    reduce<Sequence, Result>(into: Result, param2: (param0: [Result, Self.Element])=> void): Result;
    /**
     * Returns an array containing the elements of this sequence in reverse
 
order.
     */
    reversed<Sequence>(): Self.Element[];
    /**
     * @paramLabel _
     */
    flatMap<Sequence, SegmentOfResult>(param1: (param0: (Self.Element))=> SegmentOfResult): SegmentOfResult.Element[];
    /**
     * @paramLabel _
     */
    compactMap<Sequence, ElementOfResult>(param1: (param0: (Self.Element))=> ElementOfResult): ElementOfResult[];
    /**
     * Returns the elements of the sequence, sorted using the given predicate as
 
the comparison between elements.
     */
    sorted<Sequence, Self.Element>(): Self.Element[];
    /**
     * Returns the elements of the sequence, sorted using the given predicate as
 
the comparison between elements.
     * @paramLabel by
     */
    sorted<Sequence>(by: (param0: [Self.Element, Self.Element])=> Swift.Bool): Self.Element[];
    /**
     * Returns a new string by concatenating the elements of the sequence,
 
adding the given separator between each element.
     * @paramLabel separator
     */
    joined<Sequence, Self.Element>(separator: Swift.String): Swift.String;
    /**
     * @paramLabel _
     */
    flatMap<Sequence, ElementOfResult>(param1: (param0: (Self.Element))=> ElementOfResult): ElementOfResult[];
}