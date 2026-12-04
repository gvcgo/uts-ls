import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * A protocol that defines methods that URL session instances call on their delegates to handle task-level events.
 */
export interface URLSessionTaskDelegate<URLSessionTaskDelegate> extends URLSessionDelegate, NSObjectProtocol{
    /**
     * Tells the delegate that the session finished collecting metrics for the task.
     * @paramLabel _
     * @paramLabel didCreateTask
     */
    urlSession<URLSessionTaskDelegate>(param1: Foundation.URLSession, didCreateTask: Foundation.URLSessionTask): void;
    /**
     * Tells the delegate that the session finished collecting metrics for the task.
     * @paramLabel _
     * @paramLabel task
     * @paramLabel willBeginDelayedRequest
     * @paramLabel completionHandler
     */
    urlSession<URLSessionTaskDelegate>(param1: Foundation.URLSession, task: Foundation.URLSessionTask, willBeginDelayedRequest: Foundation.URLRequest, completionHandler: (param0: [Foundation.URLSession.DelayedRequestDisposition, Foundation.URLRequest])=> void): void;
    /**
     * Tells the delegate that the session finished collecting metrics for the task.
     * @paramLabel _
     * @paramLabel task
     * @paramLabel willBeginDelayedRequest
     */
    urlSession<URLSessionTaskDelegate>(param1: Foundation.URLSession, task: Foundation.URLSessionTask, willBeginDelayedRequest: Foundation.URLRequest): [Foundation.URLSession.DelayedRequestDisposition, Foundation.URLRequest];
    /**
     * Tells the delegate that the session finished collecting metrics for the task.
     * @paramLabel _
     * @paramLabel taskIsWaitingForConnectivity
     */
    urlSession<URLSessionTaskDelegate>(param1: Foundation.URLSession, taskIsWaitingForConnectivity: Foundation.URLSessionTask): void;
    /**
     * Tells the delegate that the session finished collecting metrics for the task.
     * @paramLabel _
     * @paramLabel task
     * @paramLabel willPerformHTTPRedirection
     * @paramLabel newRequest
     * @paramLabel completionHandler
     */
    urlSession<URLSessionTaskDelegate>(param1: Foundation.URLSession, task: Foundation.URLSessionTask, willPerformHTTPRedirection: Foundation.HTTPURLResponse, newRequest: Foundation.URLRequest, completionHandler: (param0: (Foundation.URLRequest))=> void): void;
    /**
     * Tells the delegate that the session finished collecting metrics for the task.
     * @paramLabel _
     * @paramLabel task
     * @paramLabel willPerformHTTPRedirection
     * @paramLabel newRequest
     */
    urlSession<URLSessionTaskDelegate>(param1: Foundation.URLSession, task: Foundation.URLSessionTask, willPerformHTTPRedirection: Foundation.HTTPURLResponse, newRequest: Foundation.URLRequest): Foundation.URLRequest;
    /**
     * Tells the delegate that the session finished collecting metrics for the task.
     * @paramLabel _
     * @paramLabel task
     * @paramLabel didReceive
     * @paramLabel completionHandler
     */
    urlSession<URLSessionTaskDelegate>(param1: Foundation.URLSession, task: Foundation.URLSessionTask, didReceive: Foundation.URLAuthenticationChallenge, completionHandler: (param0: [Foundation.URLSession.AuthChallengeDisposition, Foundation.URLCredential])=> void): void;
    /**
     * Tells the delegate that the session finished collecting metrics for the task.
     * @paramLabel _
     * @paramLabel task
     * @paramLabel didReceive
     */
    urlSession<URLSessionTaskDelegate>(param1: Foundation.URLSession, task: Foundation.URLSessionTask, didReceive: Foundation.URLAuthenticationChallenge): [Foundation.URLSession.AuthChallengeDisposition, Foundation.URLCredential];
    /**
     * Tells the delegate that the session finished collecting metrics for the task.
     * @paramLabel _
     * @paramLabel task
     * @paramLabel needNewBodyStream
     */
    urlSession<URLSessionTaskDelegate>(param1: Foundation.URLSession, task: Foundation.URLSessionTask, needNewBodyStream: (param0: (Foundation.InputStream))=> void): void;
    /**
     * Tells the delegate that the session finished collecting metrics for the task.
     * @paramLabel _
     * @paramLabel needNewBodyStreamForTask
     */
    urlSession<URLSessionTaskDelegate>(param1: Foundation.URLSession, needNewBodyStreamForTask: Foundation.URLSessionTask): Foundation.InputStream;
    /**
     * Tells the delegate that the session finished collecting metrics for the task.
     * @paramLabel _
     * @paramLabel task
     * @paramLabel didSendBodyData
     * @paramLabel totalBytesSent
     * @paramLabel totalBytesExpectedToSend
     */
    urlSession<URLSessionTaskDelegate>(param1: Foundation.URLSession, task: Foundation.URLSessionTask, didSendBodyData: Swift.Int64, totalBytesSent: Swift.Int64, totalBytesExpectedToSend: Swift.Int64): void;
    /**
     * Tells the delegate that the session finished collecting metrics for the task.
     * @paramLabel _
     * @paramLabel task
     * @paramLabel didFinishCollecting
     */
    urlSession<URLSessionTaskDelegate>(param1: Foundation.URLSession, task: Foundation.URLSessionTask, didFinishCollecting: Foundation.URLSessionTaskMetrics): void;
    /**
     * Tells the delegate that the session finished collecting metrics for the task.
     * @paramLabel _
     * @paramLabel task
     * @paramLabel didCompleteWithError
     */
    urlSession<URLSessionTaskDelegate>(param1: Foundation.URLSession, task: Foundation.URLSessionTask, didCompleteWithError: Error): void;
}