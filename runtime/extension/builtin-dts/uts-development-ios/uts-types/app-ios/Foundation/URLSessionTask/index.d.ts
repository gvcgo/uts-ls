export * from "./State"

import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

/**
 * A task, like downloading a specific resource, performed in a URL session.
 */
export class URLSessionTask extends ObjectiveC.NSObject{
    /**
     * An identifier uniquely identifying the task within a given session.
     */
    taskIdentifier: Swift.Int
    /**
     * The original request object passed when the task was created.
     */
    originalRequest: Foundation.URLRequest
    /**
     * The URL request object currently being handled by the task.
     */
    currentRequest: Foundation.URLRequest
    /**
     * The server’s response to the currently active request.
     */
    response: Foundation.URLResponse
    /**
     * A delegate specific to the task.
     */
    delegate: Foundation.URLSessionTaskDelegate
    /**
     * A representation of the overall task progress.
     */
    progress: Foundation.Progress
    /**
     * The earliest date at which the network load should begin.
     */
    earliestBeginDate: Foundation.Date
    /**
     * A best-guess upper bound on the number of bytes the client expects to send.
     */
    countOfBytesClientExpectsToSend: Swift.Int64
    /**
     * A best-guess upper bound on the number of bytes the client expects to receive.
     */
    countOfBytesClientExpectsToReceive: Swift.Int64
    /**
     * The number of bytes that the task has sent to the server in the request body.
     */
    countOfBytesSent: Swift.Int64
    /**
     * The number of bytes that the task has received from the server in the response body.
     */
    countOfBytesReceived: Swift.Int64
    /**
     * The number of bytes that the task expects to send in the request body.
     */
    countOfBytesExpectedToSend: Swift.Int64
    /**
     * The number of bytes that the task expects to receive in the response body.
     */
    countOfBytesExpectedToReceive: Swift.Int64
    /**
     * An app-provided string value for the current task.
     */
    taskDescription: Swift.String
    /**
     * Cancels the task.
     */
    cancel(): void;
    /**
     * The current state of the task—active, suspended, in the process of being canceled, or completed.
     */
    state: Foundation.URLSessionTask.State
    /**
     * An error object that indicates why the task failed.
     */
    error: Error
    /**
     * Temporarily suspends a task.
     */
    suspend(): void;
    /**
     * Resumes the task, if it is suspended.
     */
    resume(): void;
    /**
     * The relative priority at which you’d like a host to handle the task, specified as a floating point value between 
 (lowest priority) and 
 (highest priority).
     */
    priority: Swift.Float
    /**
     * A Boolean value that determines whether to deliver a partial response body in increments.
     */
    prefersIncrementalDelivery: Swift.Bool
    /**
     * Initializes an empty URL sesson task.
     */
    constructor();
    /**
     * Creates a new URL session task.
     */
    static new(): URLSessionTask;
    /**
     * The default URL session task priority, used implicitly for any task you have not prioritized.
     */
    static defaultPriority: Swift.Float
    /**
     * A low URL session task priority, with a floating point value above the minimum of 
 and below the default value.
     */
    static lowPriority: Swift.Float
    /**
     * A high URL session task priority, with a floating point value above the default value and below the maximum of 
.
     */
    static highPriority: Swift.Float
}