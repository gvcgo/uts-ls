import * as ObjectiveC from 'ObjectiveC';
import * as CallKit from 'CallKit';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * An abstract class that declares a programmatic interface for objects that represent a telephony action.
 */
export class CXAction extends ObjectiveC.NSObject{
    /**
     * The unique identifier for the action.
     */
    uuid: Foundation.UUID
    /**
     * A Boolean value that indicates whether the action has been performed by the provider.
     */
    isComplete: Swift.Bool
    /**
     * The time after which the action cannot be completed.
     */
    timeoutDate: Foundation.Date
    /**
     * Creates a new telephony action with data in an unarchiver.
     */
    constructor();
    /**
     * Creates a new telephony action with data in an unarchiver.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * Reports the successful execution of the action.
     */
    fulfill(): void;
    /**
     * Reports the failed execution of the action.
     */
    fail(): void;
}