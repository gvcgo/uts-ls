export * from "./Error"

import * as ObjectiveC from 'ObjectiveC';
import * as Dispatch from 'Dispatch';
import * as Swift from 'Swift';
import * as BackgroundTasks from 'BackgroundTasks';

/**
 * A class for scheduling task requests that launch your app in the background.
 */
export class BGTaskScheduler extends ObjectiveC.NSObject{
    /**
     * The shared background task scheduler instance.
     */
    static shared: BackgroundTasks.BGTaskScheduler
    /**
     * Register a launch handler for the task with the associated identifier that’s executed on the specified queue.
     * @paramLabel forTaskWithIdentifier
     * @paramLabel using
     * @paramLabel launchHandler
     */
    register(forTaskWithIdentifier: Swift.String, using: Dispatch.DispatchQueue, launchHandler: (param0: (BackgroundTasks.BGTask))=> void): Swift.Bool;
    /**
     * Submit a previously registered background task for execution.
     * @paramLabel _
     */
    submit(param1: BackgroundTasks.BGTaskRequest): void;
    /**
     * Cancel a previously scheduled task request.
     * @paramLabel taskRequestWithIdentifier
     */
    cancel(taskRequestWithIdentifier: Swift.String): void;
    /**
     * Cancel all scheduled task requests.
     */
    cancelAllTaskRequests(): void;
    /**
     * Request a list of unexecuted scheduled task requests.
     * @paramLabel completionHandler
     */
    getPendingTaskRequests(completionHandler: (param0: (BackgroundTasks.BGTaskRequest[]))=> void): void;
    pendingTaskRequests(): BackgroundTasks.BGTaskRequest[];
    /**
     * The background tasks error domain as a string.
     */
    static errorDomain: Swift.String
}