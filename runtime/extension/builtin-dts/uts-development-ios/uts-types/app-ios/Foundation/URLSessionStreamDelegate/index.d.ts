import * as Foundation from 'Foundation';

/**
 * A protocol that defines methods that URL session instances call on their delegates to handle task-level events specific to stream tasks.
 */
export interface URLSessionStreamDelegate<URLSessionStreamDelegate> extends URLSessionTaskDelegate, URLSessionDelegate, NSObjectProtocol{
    /**
     * Tells the delegate that the write side of the underlying socket has been closed.
     * @paramLabel _
     * @paramLabel readClosedFor
     */
    urlSession<URLSessionStreamDelegate>(param1: Foundation.URLSession, readClosedFor: Foundation.URLSessionStreamTask): void;
    /**
     * Tells the delegate that the write side of the underlying socket has been closed.
     * @paramLabel _
     * @paramLabel writeClosedFor
     */
    urlSession<URLSessionStreamDelegate>(param1: Foundation.URLSession, writeClosedFor: Foundation.URLSessionStreamTask): void;
    /**
     * Tells the delegate that the write side of the underlying socket has been closed.
     * @paramLabel _
     * @paramLabel betterRouteDiscoveredFor
     */
    urlSession<URLSessionStreamDelegate>(param1: Foundation.URLSession, betterRouteDiscoveredFor: Foundation.URLSessionStreamTask): void;
    /**
     * Tells the delegate that the write side of the underlying socket has been closed.
     * @paramLabel _
     * @paramLabel streamTask
     * @paramLabel didBecome
     * @paramLabel outputStream
     */
    urlSession<URLSessionStreamDelegate>(param1: Foundation.URLSession, streamTask: Foundation.URLSessionStreamTask, didBecome: Foundation.InputStream, outputStream: Foundation.OutputStream): void;
}