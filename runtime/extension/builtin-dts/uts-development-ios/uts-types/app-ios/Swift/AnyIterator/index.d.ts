import * as Swift from 'Swift';

/**
 * A type-erased iterator of 
.
 */
export class AnyIterator<Element>{
    /**
     * Creates an iterator that wraps the given closure in its 
 method.
     * @paramLabel _
     */
    constructor<Element = I.Element, I>(param1: I);
    /**
     * Creates an iterator that wraps the given closure in its 
 method.
     * @paramLabel _
     */
    constructor<Element>(param1: (param0: void)=> Element);
    /**
     * Advances to the next element and returns it, or 
 if no next element
 
exists.
     */
    next<Element>(): Element;
}