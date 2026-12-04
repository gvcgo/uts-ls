export * from "./AsyncBytes"
export * from "./DataTaskPublisher"
export * from "./ResponseDisposition"
export * from "./AuthChallengeDisposition"
export * from "./DelayedRequestDisposition"

import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * An object that coordinates a group of related, network data transfer tasks.
 */
export class URLSession extends ObjectiveC.NSObject{
    /**
     * The shared singleton session object.
     */
    static shared: Foundation.URLSession
    /**
     * Creates a session with the specified session configuration, delegate, and operation queue.
     * @paramLabel configuration
     */
    constructor(configuration: Foundation.URLSessionConfiguration);
    /**
     * Creates a session with the specified session configuration, delegate, and operation queue.
     * @paramLabel configuration
     * @paramLabel delegate
     * @paramLabel delegateQueue
     */
    constructor(configuration: Foundation.URLSessionConfiguration, delegate: Foundation.URLSessionDelegate, delegateQueue: Foundation.OperationQueue);
    /**
     * The operation queue provided when this object was created.
     */
    delegateQueue: Foundation.OperationQueue
    /**
     * The delegate assigned when this object was created.
     */
    delegate: Foundation.URLSessionDelegate
    /**
     * A copy of the configuration object for this session.
     */
    configuration: Foundation.URLSessionConfiguration
    /**
     * An app-defined descriptive label for the session.
     */
    sessionDescription: Swift.String
    /**
     * Invalidates the session, allowing any outstanding tasks to finish.
     */
    finishTasksAndInvalidate(): void;
    /**
     * Cancels all outstanding tasks and then invalidates the session.
     */
    invalidateAndCancel(): void;
    /**
     * Empties all cookies, caches and credential stores, removes disk files, flushes in-progress downloads to disk, and ensures that future requests occur on a new socket.
     * @paramLabel completionHandler
     */
    reset(completionHandler: (param0: void)=> void): void;
    /**
     * Empties all cookies, caches and credential stores, removes disk files, flushes in-progress downloads to disk, and ensures that future requests occur on a new socket.
     */
    reset(): void;
    /**
     * Flushes cookies and credentials to disk, clears transient caches, and ensures that future requests occur on a new TCP connection.
     * @paramLabel completionHandler
     */
    flush(completionHandler: (param0: void)=> void): void;
    /**
     * Flushes cookies and credentials to disk, clears transient caches, and ensures that future requests occur on a new TCP connection.
     */
    flush(): void;
    /**
     * Asynchronously calls a completion callback with all data, upload, and download tasks in a session.
     * @paramLabel _
     */
    getTasksWithCompletionHandler(param1: (param0: [Foundation.URLSessionDataTask[], Foundation.URLSessionUploadTask[], Foundation.URLSessionDownloadTask[]])=> void): void;
    tasks: [Foundation.URLSessionDataTask[], Foundation.URLSessionUploadTask[], Foundation.URLSessionDownloadTask[]]
    /**
     * Asynchronously calls a completion callback with all tasks in a session
     * @paramLabel completionHandler
     */
    getAllTasks(completionHandler: (param0: (Foundation.URLSessionTask[]))=> void): void;
    allTasks: Foundation.URLSessionTask[]
    /**
     * Creates a task that retrieves the contents of a URL based on the specified URL request object, and calls a handler upon completion. 
     * @paramLabel with
     */
    dataTask(_with: Foundation.URLRequest): Foundation.URLSessionDataTask;
    /**
     * Creates a task that retrieves the contents of a URL based on the specified URL request object, and calls a handler upon completion. 
     * @paramLabel with
     */
    dataTask(_with: Foundation.URL): Foundation.URLSessionDataTask;
    /**
     * Creates a task that performs an HTTP request for uploading data based on the specified URL request.
     * @paramLabel with
     * @paramLabel fromFile
     */
    uploadTask(_with: Foundation.URLRequest, fromFile: Foundation.URL): Foundation.URLSessionUploadTask;
    /**
     * Creates a task that performs an HTTP request for uploading data based on the specified URL request.
     * @paramLabel with
     * @paramLabel from
     */
    uploadTask(_with: Foundation.URLRequest, from: Foundation.Data): Foundation.URLSessionUploadTask;
    /**
     * Creates a task that performs an HTTP request for uploading data based on the specified URL request.
     * @paramLabel withStreamedRequest
     */
    uploadTask(withStreamedRequest: Foundation.URLRequest): Foundation.URLSessionUploadTask;
    /**
     * Creates a download task to resume a previously canceled or failed download and calls a handler upon completion. 
     * @paramLabel with
     */
    downloadTask(_with: Foundation.URLRequest): Foundation.URLSessionDownloadTask;
    /**
     * Creates a download task to resume a previously canceled or failed download and calls a handler upon completion. 
     * @paramLabel with
     */
    downloadTask(_with: Foundation.URL): Foundation.URLSessionDownloadTask;
    /**
     * Creates a download task to resume a previously canceled or failed download and calls a handler upon completion. 
     * @paramLabel withResumeData
     */
    downloadTask(withResumeData: Foundation.Data): Foundation.URLSessionDownloadTask;
    /**
     * Creates a task that establishes a bidirectional TCP/IP connection using a specified network service.
     * @paramLabel withHostName
     * @paramLabel port
     */
    streamTask(withHostName: Swift.String, port: Swift.Int): Foundation.URLSessionStreamTask;
    /**
     * Creates a task that establishes a bidirectional TCP/IP connection using a specified network service.
     * @paramLabel with
     */
    streamTask(_with: Foundation.NetService): Foundation.URLSessionStreamTask;
    /**
     * Creates a WebSocket task given a URL and an array of protocols.
     * @paramLabel with
     */
    webSocketTask(_with: Foundation.URL): Foundation.URLSessionWebSocketTask;
    /**
     * Creates a WebSocket task given a URL and an array of protocols.
     * @paramLabel with
     * @paramLabel protocols
     */
    webSocketTask(_with: Foundation.URL, protocols: Swift.String[]): Foundation.URLSessionWebSocketTask;
    /**
     * Creates a WebSocket task given a URL and an array of protocols.
     * @paramLabel with
     */
    webSocketTask(_with: Foundation.URLRequest): Foundation.URLSessionWebSocketTask;
    /**
     * Creates a session with the specified session configuration, delegate, and operation queue.
     */
    constructor();
    static new(): URLSession;
    /**
     * Creates a task that retrieves the contents of a URL based on the specified URL request object, and calls a handler upon completion. 
     * @paramLabel with
     * @paramLabel completionHandler
     */
    dataTask(_with: Foundation.URLRequest, completionHandler: (param0: [Foundation.Data, Foundation.URLResponse, Error])=> void): Foundation.URLSessionDataTask;
    /**
     * Creates a task that retrieves the contents of a URL based on the specified URL request object, and calls a handler upon completion. 
     * @paramLabel with
     * @paramLabel completionHandler
     */
    dataTask(_with: Foundation.URL, completionHandler: (param0: [Foundation.Data, Foundation.URLResponse, Error])=> void): Foundation.URLSessionDataTask;
    /**
     * Creates a task that performs an HTTP request for uploading data based on the specified URL request.
     * @paramLabel with
     * @paramLabel fromFile
     * @paramLabel completionHandler
     */
    uploadTask(_with: Foundation.URLRequest, fromFile: Foundation.URL, completionHandler: (param0: [Foundation.Data, Foundation.URLResponse, Error])=> void): Foundation.URLSessionUploadTask;
    /**
     * Creates a task that performs an HTTP request for uploading data based on the specified URL request.
     * @paramLabel with
     * @paramLabel from
     * @paramLabel completionHandler
     */
    uploadTask(_with: Foundation.URLRequest, from: Foundation.Data, completionHandler: (param0: [Foundation.Data, Foundation.URLResponse, Error])=> void): Foundation.URLSessionUploadTask;
    /**
     * Creates a download task to resume a previously canceled or failed download and calls a handler upon completion. 
     * @paramLabel with
     * @paramLabel completionHandler
     */
    downloadTask(_with: Foundation.URLRequest, completionHandler: (param0: [Foundation.URL, Foundation.URLResponse, Error])=> void): Foundation.URLSessionDownloadTask;
    /**
     * Creates a download task to resume a previously canceled or failed download and calls a handler upon completion. 
     * @paramLabel with
     * @paramLabel completionHandler
     */
    downloadTask(_with: Foundation.URL, completionHandler: (param0: [Foundation.URL, Foundation.URLResponse, Error])=> void): Foundation.URLSessionDownloadTask;
    /**
     * Creates a download task to resume a previously canceled or failed download and calls a handler upon completion. 
     * @paramLabel withResumeData
     * @paramLabel completionHandler
     */
    downloadTask(withResumeData: Foundation.Data, completionHandler: (param0: [Foundation.URL, Foundation.URLResponse, Error])=> void): Foundation.URLSessionDownloadTask;
    /**
     * Returns a publisher that wraps a URL session data task for a given URL.
     * @paramLabel for
     */
    dataTaskPublisher(_for: Foundation.URL): Foundation.URLSession.DataTaskPublisher;
    /**
     * Returns a publisher that wraps a URL session data task for a given URL.
     * @paramLabel for
     */
    dataTaskPublisher(_for: Foundation.URLRequest): Foundation.URLSession.DataTaskPublisher;
    /**
     * Retrieves the contents of a URL and delivers the data asynchronously.
     * @paramLabel for
     * @paramLabel delegate
     */
    data(_for: Foundation.URLRequest, delegate: Foundation.URLSessionTaskDelegate): [Foundation.Data, Foundation.URLResponse];
    /**
     * Retrieves the contents of a URL and delivers the data asynchronously.
     * @paramLabel from
     * @paramLabel delegate
     */
    data(from: Foundation.URL, delegate: Foundation.URLSessionTaskDelegate): [Foundation.Data, Foundation.URLResponse];
    /**
     * Uploads data to a URL and delivers the result asynchronously.
     * @paramLabel for
     * @paramLabel fromFile
     * @paramLabel delegate
     */
    upload(_for: Foundation.URLRequest, fromFile: Foundation.URL, delegate: Foundation.URLSessionTaskDelegate): [Foundation.Data, Foundation.URLResponse];
    /**
     * Uploads data to a URL and delivers the result asynchronously.
     * @paramLabel for
     * @paramLabel from
     * @paramLabel delegate
     */
    upload(_for: Foundation.URLRequest, from: Foundation.Data, delegate: Foundation.URLSessionTaskDelegate): [Foundation.Data, Foundation.URLResponse];
    /**
     * Resumes a previously-paused download and delivers the URL of the saved file asynchronously.
     * @paramLabel for
     * @paramLabel delegate
     */
    download(_for: Foundation.URLRequest, delegate: Foundation.URLSessionTaskDelegate): [Foundation.URL, Foundation.URLResponse];
    /**
     * Resumes a previously-paused download and delivers the URL of the saved file asynchronously.
     * @paramLabel from
     * @paramLabel delegate
     */
    download(from: Foundation.URL, delegate: Foundation.URLSessionTaskDelegate): [Foundation.URL, Foundation.URLResponse];
    /**
     * Resumes a previously-paused download and delivers the URL of the saved file asynchronously.
     * @paramLabel resumeFrom
     * @paramLabel delegate
     */
    download(resumeFrom: Foundation.Data, delegate: Foundation.URLSessionTaskDelegate): [Foundation.URL, Foundation.URLResponse];
    /**
     * Retrieves the contents of a given URL and delivers an asynchronous sequence of bytes.
     * @paramLabel for
     * @paramLabel delegate
     */
    bytes(_for: Foundation.URLRequest, delegate: Foundation.URLSessionTaskDelegate): [Foundation.URLSession.AsyncBytes, Foundation.URLResponse];
    /**
     * Retrieves the contents of a given URL and delivers an asynchronous sequence of bytes.
     * @paramLabel from
     * @paramLabel delegate
     */
    bytes(from: Foundation.URL, delegate: Foundation.URLSessionTaskDelegate): [Foundation.URLSession.AsyncBytes, Foundation.URLResponse];
    /**
     * Retrieves the contents of a URL and delivers the data asynchronously.
     * @paramLabel for
     */
    data(_for: Foundation.URLRequest): [Foundation.Data, Foundation.URLResponse];
    /**
     * Retrieves the contents of a URL and delivers the data asynchronously.
     * @paramLabel from
     */
    data(from: Foundation.URL): [Foundation.Data, Foundation.URLResponse];
    /**
     * Uploads data to a URL and delivers the result asynchronously.
     * @paramLabel for
     * @paramLabel fromFile
     */
    upload(_for: Foundation.URLRequest, fromFile: Foundation.URL): [Foundation.Data, Foundation.URLResponse];
    /**
     * Uploads data to a URL and delivers the result asynchronously.
     * @paramLabel for
     * @paramLabel from
     */
    upload(_for: Foundation.URLRequest, from: Foundation.Data): [Foundation.Data, Foundation.URLResponse];
}