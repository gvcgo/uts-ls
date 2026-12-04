export * from "./StoragePolicy"

import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * An object that maps URL requests to cached response objects.
 */
export class URLCache extends ObjectiveC.NSObject{
    /**
     * The shared URL cache instance.
     */
    static shared: Foundation.URLCache
    /**
     * Creates a URL cache object with the specified values.
     * @paramLabel memoryCapacity
     * @paramLabel diskCapacity
     * @paramLabel diskPath
     */
    constructor(memoryCapacity: Swift.Int, diskCapacity: Swift.Int, diskPath: Swift.String);
    /**
     * Returns the cached URL response in the cache for the specified URL request.
     * @paramLabel for
     */
    cachedResponse(_for: Foundation.URLRequest): Foundation.CachedURLResponse;
    /**
     * Stores a cached URL response for a specified data task.
     * @paramLabel _
     * @paramLabel for
     */
    storeCachedResponse(param1: Foundation.CachedURLResponse, _for: Foundation.URLRequest): void;
    /**
     * Removes the cached URL response for a specified data task.
     * @paramLabel for
     */
    removeCachedResponse(_for: Foundation.URLRequest): void;
    /**
     * Clears the receiver’s cache, removing all stored cached URL responses.
     */
    removeAllCachedResponses(): void;
    /**
     * Clears the given cache of any cached responses since the provided date.
     * @paramLabel since
     */
    removeCachedResponses(since: Foundation.Date): void;
    /**
     * The capacity of the in-memory cache, in bytes.
     */
    memoryCapacity: Swift.Int
    /**
     * The capacity of the on-disk cache, in bytes.
     */
    diskCapacity: Swift.Int
    /**
     * The current size of the in-memory cache, in bytes.
     */
    currentMemoryUsage: Swift.Int
    /**
     * The current size of the on-disk cache, in bytes.
     */
    currentDiskUsage: Swift.Int
    /**
     * Creates a URL cache object with the specified values.
     */
    constructor();
    /**
     * Stores a cached URL response for a specified data task.
     * @paramLabel _
     * @paramLabel for
     */
    storeCachedResponse(param1: Foundation.CachedURLResponse, _for: Foundation.URLSessionDataTask): void;
    /**
     * Gets the cached URL response for a data task, passing it to the provided completion handler.
     * @paramLabel for
     * @paramLabel completionHandler
     */
    getCachedResponse(_for: Foundation.URLSessionDataTask, completionHandler: (param0: (Foundation.CachedURLResponse))=> void): void;
    /**
     * Returns the cached URL response in the cache for the specified URL request.
     * @paramLabel for
     */
    cachedResponse(_for: Foundation.URLSessionDataTask): Foundation.CachedURLResponse;
    /**
     * Removes the cached URL response for a specified data task.
     * @paramLabel for
     */
    removeCachedResponse(_for: Foundation.URLSessionDataTask): void;
    /**
     * Creates a URL cache object with the specified values.
     * @paramLabel memoryCapacity
     * @paramLabel diskCapacity
     * @paramLabel directory
     */
    constructor(memoryCapacity: Swift.Int, diskCapacity: Swift.Int, directory: Foundation.URL);
}