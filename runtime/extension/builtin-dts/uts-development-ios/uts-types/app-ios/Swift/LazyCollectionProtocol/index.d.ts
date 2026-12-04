import * as Self from 'Self';
import * as Swift from 'Swift';

export interface LazyCollectionProtocol<LazyCollectionProtocol, Self.Elements> extends LazySequenceProtocol, Sequence, Collection{
    lazy: Swift.LazySequence<Self.Elements>
    lazy: Self.Elements
}