import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as BackgroundTasks from 'BackgroundTasks';

/**
 * A request to launch your app in the background to execute a short refresh task.
 */
export class BGAppRefreshTaskRequest extends BackgroundTasks.BGTaskRequest{
    /**
     * Return a new refresh task request for the specified identifier.
     * @paramLabel identifier
     */
    constructor(identifier: Swift.String);
}