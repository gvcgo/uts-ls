import * as ObjectiveC from 'ObjectiveC';
import * as ClassKit from 'ClassKit';
import * as Swift from 'Swift';

/**
 * Activity information that signifies a quantity.
 */
export class CLSQuantityItem extends ClassKit.CLSActivityItem{
    /**
     * A quantity associated with the task.
     */
    quantity: Swift.Double
    /**
     * Initializes an activity item that records a discrete quantity.
     * @paramLabel identifier
     * @paramLabel title
     */
    constructor(identifier: Swift.String, title: Swift.String);
}