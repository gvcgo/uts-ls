import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * A protocol that most delegates of a URL connection implement to receive data associated with the connection.
 */
export interface NSURLConnectionDataDelegate<NSURLConnectionDataDelegate> extends NSURLConnectionDelegate, NSObjectProtocol{
    /**
     * Sent before the connection stores a cached response in the cache, to give the delegate an opportunity to alter it.
     * @paramLabel _
     * @paramLabel willSend
     * @paramLabel redirectResponse
     */
    connection<NSURLConnectionDataDelegate>(param1: Foundation.NSURLConnection, willSend: Foundation.URLRequest, redirectResponse: Foundation.URLResponse): Foundation.URLRequest;
    /**
     * Sent before the connection stores a cached response in the cache, to give the delegate an opportunity to alter it.
     * @paramLabel _
     * @paramLabel didReceive
     */
    connection<NSURLConnectionDataDelegate>(param1: Foundation.NSURLConnection, didReceive: Foundation.URLResponse): void;
    /**
     * Sent before the connection stores a cached response in the cache, to give the delegate an opportunity to alter it.
     * @paramLabel _
     * @paramLabel didReceive
     */
    connection<NSURLConnectionDataDelegate>(param1: Foundation.NSURLConnection, didReceive: Foundation.Data): void;
    /**
     * Sent before the connection stores a cached response in the cache, to give the delegate an opportunity to alter it.
     * @paramLabel _
     * @paramLabel needNewBodyStream
     */
    connection<NSURLConnectionDataDelegate>(param1: Foundation.NSURLConnection, needNewBodyStream: Foundation.URLRequest): Foundation.InputStream;
    /**
     * Sent before the connection stores a cached response in the cache, to give the delegate an opportunity to alter it.
     * @paramLabel _
     * @paramLabel didSendBodyData
     * @paramLabel totalBytesWritten
     * @paramLabel totalBytesExpectedToWrite
     */
    connection<NSURLConnectionDataDelegate>(param1: Foundation.NSURLConnection, didSendBodyData: Swift.Int, totalBytesWritten: Swift.Int, totalBytesExpectedToWrite: Swift.Int): void;
    /**
     * Sent before the connection stores a cached response in the cache, to give the delegate an opportunity to alter it.
     * @paramLabel _
     * @paramLabel willCacheResponse
     */
    connection<NSURLConnectionDataDelegate>(param1: Foundation.NSURLConnection, willCacheResponse: Foundation.CachedURLResponse): Foundation.CachedURLResponse;
    /**
     * Sent when a connection has finished loading successfully.
     * @paramLabel _
     */
    connectionDidFinishLoading<NSURLConnectionDataDelegate>(param1: Foundation.NSURLConnection): void;
}