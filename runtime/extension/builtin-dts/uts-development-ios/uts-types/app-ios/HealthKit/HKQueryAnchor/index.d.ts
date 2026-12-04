import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as HealthKit from 'HealthKit';

/**
 * An object used to identify all the samples previously returned by an anchored object query.
 */
export class HKQueryAnchor extends ObjectiveC.NSObject{
    /**
     * Returns an anchor object from the provided anchor value.
     * @paramLabel fromValue
     */
    constructor(fromValue: Swift.Int);
}