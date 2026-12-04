import * as Foundation from 'Foundation';

/**
 * A protocol that defines methods that URL session instances call on their delegates to handle task-level events specific to data and upload tasks. 
 */
export interface URLSessionDataDelegate<URLSessionDataDelegate> extends URLSessionTaskDelegate, URLSessionDelegate, NSObjectProtocol{
    /**
     * Asks the delegate whether the data (or upload) task should store the response in the cache.
     * @paramLabel _
     * @paramLabel dataTask
     * @paramLabel didReceive
     * @paramLabel completionHandler
     */
    urlSession<URLSessionDataDelegate>(param1: Foundation.URLSession, dataTask: Foundation.URLSessionDataTask, didReceive: Foundation.URLResponse, completionHandler: (param0: (Foundation.URLSession.ResponseDisposition))=> void): void;
    /**
     * Asks the delegate whether the data (or upload) task should store the response in the cache.
     * @paramLabel _
     * @paramLabel dataTask
     * @paramLabel didReceive
     */
    urlSession<URLSessionDataDelegate>(param1: Foundation.URLSession, dataTask: Foundation.URLSessionDataTask, didReceive: Foundation.URLResponse): Foundation.URLSession.ResponseDisposition;
    /**
     * Asks the delegate whether the data (or upload) task should store the response in the cache.
     * @paramLabel _
     * @paramLabel dataTask
     * @paramLabel didBecome
     */
    urlSession<URLSessionDataDelegate>(param1: Foundation.URLSession, dataTask: Foundation.URLSessionDataTask, didBecome: Foundation.URLSessionDownloadTask): void;
    /**
     * Asks the delegate whether the data (or upload) task should store the response in the cache.
     * @paramLabel _
     * @paramLabel dataTask
     * @paramLabel didBecome
     */
    urlSession<URLSessionDataDelegate>(param1: Foundation.URLSession, dataTask: Foundation.URLSessionDataTask, didBecome: Foundation.URLSessionStreamTask): void;
    /**
     * Asks the delegate whether the data (or upload) task should store the response in the cache.
     * @paramLabel _
     * @paramLabel dataTask
     * @paramLabel didReceive
     */
    urlSession<URLSessionDataDelegate>(param1: Foundation.URLSession, dataTask: Foundation.URLSessionDataTask, didReceive: Foundation.Data): void;
    /**
     * Asks the delegate whether the data (or upload) task should store the response in the cache.
     * @paramLabel _
     * @paramLabel dataTask
     * @paramLabel willCacheResponse
     * @paramLabel completionHandler
     */
    urlSession<URLSessionDataDelegate>(param1: Foundation.URLSession, dataTask: Foundation.URLSessionDataTask, willCacheResponse: Foundation.CachedURLResponse, completionHandler: (param0: (Foundation.CachedURLResponse))=> void): void;
    /**
     * Asks the delegate whether the data (or upload) task should store the response in the cache.
     * @paramLabel _
     * @paramLabel dataTask
     * @paramLabel willCacheResponse
     */
    urlSession<URLSessionDataDelegate>(param1: Foundation.URLSession, dataTask: Foundation.URLSessionDataTask, willCacheResponse: Foundation.CachedURLResponse): Foundation.CachedURLResponse;
}