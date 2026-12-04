import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * An object that enables you to start and stop URL requests.
 */
export class NSURLConnection extends ObjectiveC.NSObject{
    /**
     * Returns an initialized URL connection and begins to load the data for the URL request, if specified.
     * @paramLabel request
     * @paramLabel delegate
     * @paramLabel startImmediately
     */
    constructor(request: Foundation.URLRequest, delegate: any, startImmediately: Swift.Bool);
    /**
     * Returns an initialized URL connection and begins to load the data for the URL request, if specified.
     * @paramLabel request
     * @paramLabel delegate
     */
    constructor(request: Foundation.URLRequest, delegate: any);
    /**
     * A deep copy of the original connection request.
     */
    originalRequest: Foundation.URLRequest
    /**
     * The current connection request.
     */
    currentRequest: Foundation.URLRequest
    /**
     * Causes the connection to begin loading data, if it has not already.
     */
    start(): void;
    /**
     * Cancels an asynchronous load of a request.
     */
    cancel(): void;
    /**
     * Determines the run loop and mode that the connection uses to call methods on its delegate.
     * @paramLabel in
     * @paramLabel forMode
     */
    schedule(_in: Foundation.RunLoop, forMode: Foundation.RunLoop.Mode): void;
    /**
     * Causes the connection to stop calling delegate methods in the specified run loop and mode.
     * @paramLabel from
     * @paramLabel forMode
     */
    unschedule(from: Foundation.RunLoop, forMode: Foundation.RunLoop.Mode): void;
    /**
     * Determines the operation queue that is used to call methods on the connection’s delegate.
     * @paramLabel _
     */
    setDelegateQueue(param1: Foundation.OperationQueue): void;
    /**
     * Returns whether a request can be handled based on a preflight evaluation.
     * @paramLabel _
     */
    static canHandle(param1: Foundation.URLRequest): Swift.Bool;
    /**
     * Returns an initialized URL connection and begins to load the data for the URL request, if specified.
     */
    constructor();
    /**
     * Performs a synchronous load of the specified URL request.
     * @paramLabel _
     * @paramLabel returning
     */
    static sendSynchronousRequest(param1: Foundation.URLRequest, returning: Swift.AutoreleasingUnsafeMutablePointer): Foundation.Data;
    /**
     * Loads the data for a URL request and executes a handler block on an operation queue when the request completes or fails.
     * @paramLabel _
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static sendAsynchronousRequest(param1: Foundation.URLRequest, queue: Foundation.OperationQueue, completionHandler: (param0: [Foundation.URLResponse, Foundation.Data, Error])=> void): void;
}