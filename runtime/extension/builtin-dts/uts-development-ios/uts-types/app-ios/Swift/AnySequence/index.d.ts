import * as Swift from 'Swift';

/**
 * A type-erased sequence.
 */
export class AnySequence<Element>{
    /**
     * Creates a new sequence that wraps and forwards operations to 
.
     * @paramLabel _
     */
    constructor<Element = I.Element, I>(param1: (param0: void)=> I);
    /**
     * Creates a new sequence that wraps and forwards operations to 
.
     * @paramLabel _
     */
    constructor<Element = S.Element, S>(param1: S);
    /**
     * Returns an iterator over the elements of this sequence.
     */
    makeIterator<Element>(): Swift.AnyIterator<Element>;
    /**
     * @paramLabel _
     */
    dropLast<Element>(param1: Swift.Int): Element[];
    /**
     * @paramLabel while
     */
    prefix<Element>(_while: (param0: (Element))=> Swift.Bool): Element[];
    /**
     * @paramLabel _
     */
    suffix<Element>(param1: Swift.Int): Element[];
    /**
     * A value less than or equal to the number of elements in the sequence,
 
calculated nondestructively.
     */
    underestimatedCount: Swift.Int
    /**
     * @paramLabel _
     */
    map<Element, T>(param1: (param0: (Element))=> T): T[];
    /**
     * @paramLabel _
     */
    filter<Element>(param1: (param0: (Element))=> Swift.Bool): Element[];
    /**
     * @paramLabel _
     */
    forEach<Element>(param1: (param0: (Element))=> void): void;
    /**
     * @paramLabel while
     */
    drop<Element>(_while: (param0: (Element))=> Swift.Bool): Swift.AnySequence<Element>;
    /**
     * @paramLabel _
     */
    dropFirst<Element>(param1: Swift.Int): Swift.AnySequence<Element>;
    /**
     * @paramLabel _
     */
    prefix<Element>(param1: Swift.Int): Swift.AnySequence<Element>;
}