import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as BackgroundTasks from 'BackgroundTasks';

/**
 * A request to launch your app in the background to execute a processing task that can take minutes to complete.
 */
export class BGProcessingTaskRequest extends BackgroundTasks.BGTaskRequest{
    /**
     * Return a new processing task request for the specified identifier.
     * @paramLabel identifier
     */
    constructor(identifier: Swift.String);
    /**
     * A Boolean specifying if the processing task requires network connectivity.
     */
    requiresNetworkConnectivity: Swift.Bool
    /**
     * A Boolean specifying if the processing task requires a device connected to power.
     */
    requiresExternalPower: Swift.Bool
}