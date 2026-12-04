import * as ObjectiveC from 'ObjectiveC';
import * as CoreML from 'CoreML';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * The value limitations of a number.
 */
export class MLNumericConstraint extends ObjectiveC.NSObject{
    /**
     * The smallest numerical value allowed by this constraint.
     */
    minNumber: Foundation.NSNumber
    /**
     * The largest numerical value allowed by this constraint.
     */
    maxNumber: Foundation.NSNumber
    /**
     * A set of the numbers allowed in this constraint.
     */
    enumeratedNumbers: Swift.Set<Foundation.NSNumber>
    constructor();
}