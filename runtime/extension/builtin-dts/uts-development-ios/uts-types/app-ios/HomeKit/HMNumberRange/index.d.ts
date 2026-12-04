import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as HomeKit from 'HomeKit';

/**
 * A set of numbers used to specify conditions for characteristic range threshold events.
 */
export class HMNumberRange extends ObjectiveC.NSObject{
    /**
     * Creates a one-sided number range with a maximum value.
     * @paramLabel minValue
     * @paramLabel maxValue
     */
    constructor(minValue: Foundation.NSNumber, maxValue: Foundation.NSNumber);
    /**
     * Creates a one-sided number range with a maximum value.
     * @paramLabel minValue
     */
    constructor(minValue: Foundation.NSNumber);
    /**
     * Creates a one-sided number range with a maximum value.
     * @paramLabel maxValue
     */
    constructor(maxValue: Foundation.NSNumber);
    /**
     * The minimum value of the range.
     */
    minValue: Foundation.NSNumber
    /**
     * The maximum value of the range.
     */
    maxValue: Foundation.NSNumber
}