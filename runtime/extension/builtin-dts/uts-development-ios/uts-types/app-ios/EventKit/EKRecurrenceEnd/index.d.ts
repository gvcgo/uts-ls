import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as EventKit from 'EventKit';

/**
 * A class that defines the end of a recurrence rule.
 */
export class EKRecurrenceEnd extends ObjectiveC.NSObject{
    /**
     * Initializes and returns a count-based recurrence end with a given maximum occurrence count.
     * @paramLabel end
     */
    constructor(end: Foundation.Date);
    /**
     * Initializes and returns a count-based recurrence end with a given maximum occurrence count.
     * @paramLabel occurrenceCount
     */
    constructor(occurrenceCount: Swift.Int);
    /**
     * The end date of the recurrence end, or 
 if the recurrence end is count-based.
     */
    endDate: Foundation.Date
    /**
     * The occurrence count of the recurrence end, or 
 if the recurrence end is date-based.
     */
    occurrenceCount: Swift.Int
    /**
     * Initializes and returns a count-based recurrence end with a given maximum occurrence count.
     */
    constructor();
}