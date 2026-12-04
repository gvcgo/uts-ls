import * as Swift from 'Swift';
import * as Self from 'Self';

export interface LazySequenceProtocol<LazySequenceProtocol, Self.Elements> extends Sequence{
    /**
     * A sequence containing the same elements as this one, possibly with
 
a simpler type.
     */
    elements: Self.Elements
    /**
     * Returns a lazy sequence that skips any initial elements that satisfy
 
.
     * @paramLabel while
     */
    drop<LazySequenceProtocol>(_while: (param0: (Self.Elements.Element))=> Swift.Bool): Swift.LazyDropWhileSequence<Self.Elements>;
    /**
     * Returns the elements of 
 that satisfy 
.
     * @paramLabel _
     */
    filter<LazySequenceProtocol>(param1: (param0: (Self.Elements.Element))=> Swift.Bool): Swift.LazyFilterSequence<Self.Elements>;
    /**
     * @paramLabel _
     */
    flatMap<LazySequenceProtocol, SegmentOfResult>(param1: (param0: (Self.Elements.Element))=> SegmentOfResult): Swift.LazySequence<Swift.FlattenSequence>;
    /**
     * @paramLabel _
     */
    compactMap<LazySequenceProtocol, ElementOfResult>(param1: (param0: (Self.Elements.Element))=> ElementOfResult): Swift.LazyMapSequence<Swift.LazyFilterSequence, ElementOfResult>;
    /**
     * Returns a lazy sequence that concatenates the elements of this sequence of
 
sequences.
     */
    joined<LazySequenceProtocol, Self.Element>(): Swift.LazySequence<Swift.FlattenSequence>;
    /**
     * A sequence containing the same elements as this one, possibly with
 
a simpler type.
     */
    elements: LazySequenceProtocol
    lazy: Swift.LazySequence<Self.Elements>
    lazy: Self.Elements
    /**
     * @paramLabel _
     */
    map<LazySequenceProtocol, U>(param1: (param0: (Self.Element))=> U): Swift.LazyMapSequence<Self.Elements, U>;
    /**
     * Returns a lazy sequence of the initial consecutive elements that satisfy
 
.
     * @paramLabel while
     */
    prefix<LazySequenceProtocol>(_while: (param0: (Self.Elements.Element))=> Swift.Bool): Swift.LazyPrefixWhileSequence<Self.Elements>;
    /**
     * @paramLabel _
     */
    flatMap<LazySequenceProtocol, ElementOfResult>(param1: (param0: (Self.Elements.Element))=> ElementOfResult): Swift.LazyMapSequence<Swift.LazyFilterSequence, ElementOfResult>;
}