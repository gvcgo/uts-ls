export * from "./Index"
export * from "./Iterator"

import * as Swift from 'Swift';

/**
 * A sequence whose elements consist of the initial consecutive elements of
 
some base sequence that satisfy a given predicate.
 */
export class LazyPrefixWhileSequence<Base>{
    /**
     * Returns an iterator over the elements of this sequence.
     */
    makeIterator<Base>(): Swift.LazyPrefixWhileSequence;
    /**
     * The position of the first element in a nonempty collection.
     */
    startIndex: Swift.LazyPrefixWhileSequence
    /**
     * The collection’s “past the end” position—that is, the position one
 
greater than the last valid subscript argument.
     */
    endIndex: Swift.LazyPrefixWhileSequence
    /**
     * Returns the first index where the specified value appears in the
 
collection.
     * @paramLabel after
     */
    index<Base>(after: Swift.LazyPrefixWhileSequence): Swift.LazyPrefixWhileSequence;
    /**
     * Returns the first index where the specified value appears in the
 
collection.
     * @paramLabel before
     */
    index<Base>(before: Swift.LazyPrefixWhileSequence): Swift.LazyPrefixWhileSequence;
}