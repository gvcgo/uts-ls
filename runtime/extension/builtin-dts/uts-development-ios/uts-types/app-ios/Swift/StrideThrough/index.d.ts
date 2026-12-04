import * as Swift from 'Swift';

/**
 * A sequence of values formed by striding over a closed interval.
 */
export class StrideThrough<Element>{
    /**
     * Returns an iterator over the elements of this sequence.
     */
    makeIterator<Element>(): Swift.StrideThroughIterator<Element>;
    /**
     * A value less than or equal to the number of elements in the sequence,
 
calculated nondestructively.
     */
    underestimatedCount: Swift.Int
    /**
     * The custom mirror for this instance.
     */
    customMirror: Swift.Mirror
}