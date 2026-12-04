import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as PassKit from 'PassKit';

/**
 * An object that specifies the start and end dates for a range of time.
 */
export class PKDateComponentsRange extends ObjectiveC.NSObject{
    /**
     * Creates a new time range with the start and end dates and times that you specify.
     * @paramLabel start
     * @paramLabel end
     */
    constructor(start: Foundation.DateComponents, end: Foundation.DateComponents);
    /**
     * The start date and time of the range.
     */
    startDateComponents: Foundation.DateComponents
    /**
     * The end date and time of the range.
     */
    endDateComponents: Foundation.DateComponents
}