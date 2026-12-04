export * from "./DomainResolutionProtocol"
export * from "./ResourceFetchType"

import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * An object encapsulating the metrics for a session task. 
 */
export class URLSessionTaskMetrics extends ObjectiveC.NSObject{
    /**
     * An array of metrics for each individual request-response transaction made during the execution of the task.
     */
    transactionMetrics: Foundation.URLSessionTaskTransactionMetrics[]
    /**
     * The time interval between when a task is instantiated and when the task is completed.
     */
    taskInterval: Foundation.DateInterval
    /**
     * The number of redirects that occurred during the execution of the task.
     */
    redirectCount: Swift.Int
    /**
     * Creates a task metrics instance.
     */
    constructor();
    static new(): URLSessionTaskMetrics;
}