import * as Swift from 'Swift';
import * as Elements from 'Elements';

/**
 * A type that iterates over a collection using its indices.
 */
export class IndexingIterator<Elements>{
    /**
     * Advances to the next element and returns it, or 
 if no next element
 
exists.
     */
    next<Elements>(): Elements.Element;
}