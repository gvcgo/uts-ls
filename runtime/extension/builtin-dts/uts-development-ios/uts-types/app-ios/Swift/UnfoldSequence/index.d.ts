/**
 * A sequence whose elements are produced via repeated applications of a
 
closure to some mutable state.
 */
export class UnfoldSequence<Element, State>{
    /**
     * Advances to the next element and returns it, or 
 if no next element
 
exists.
     */
    next<Element, State>(): Element;
}