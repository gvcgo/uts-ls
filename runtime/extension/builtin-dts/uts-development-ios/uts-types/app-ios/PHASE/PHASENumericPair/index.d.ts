import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as PHASE from 'PHASE';

/**
 * An ordered pair that defines a bounding box for an envelope.
 */
export class PHASENumericPair extends ObjectiveC.NSObject{
    /**
     * Creates a pair of numbers with the given values.
     * @paramLabel firstValue
     * @paramLabel secondValue
     */
    constructor(firstValue: Swift.Double, secondValue: Swift.Double);
    /**
     * The first value in the pair.
     */
    first: Swift.Double
    /**
     * The second value in the pair.
     */
    second: Swift.Double
    /**
     * Creates a pair of numbers with the given values.
     */
    constructor();
}