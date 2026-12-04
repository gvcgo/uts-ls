import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';

/**
 * An abstract class representing a task that’s run while the app is in the background.
 */
export class BGTask extends ObjectiveC.NSObject{
    /**
     * The string identifier of the task.
     */
    identifier: Swift.String
    /**
     * A handler called shortly before the task’s background time expires.
     */
    expirationHandler: (param0: void)=> void
    /**
     * Informs the background task scheduler that the task is complete.
     * @paramLabel success
     */
    setTaskCompleted(success: Swift.Bool): void;
}