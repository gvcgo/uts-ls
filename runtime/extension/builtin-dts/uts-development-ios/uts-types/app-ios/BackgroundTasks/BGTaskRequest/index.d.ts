import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

/**
 * An abstract class for representing task requests.
 */
export class BGTaskRequest extends ObjectiveC.NSObject{
    /**
     * The identifier of the task associated with the request.
     */
    identifier: Swift.String
    /**
     * The earliest date and time at which to run the task.
     */
    earliestBeginDate: Foundation.Date
}