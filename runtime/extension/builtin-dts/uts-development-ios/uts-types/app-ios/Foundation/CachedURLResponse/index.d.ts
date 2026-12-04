import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';

/**
 * A cached response to a URL request.
 */
export class CachedURLResponse extends ObjectiveC.NSObject{
    /**
     * Creates a cached URL response instance with a given server response, data, user-info dictionary, and storage policy.
     * @paramLabel response
     * @paramLabel data
     */
    constructor(response: Foundation.URLResponse, data: Foundation.Data);
    /**
     * Creates a cached URL response instance with a given server response, data, user-info dictionary, and storage policy.
     * @paramLabel response
     * @paramLabel data
     * @paramLabel userInfo
     * @paramLabel storagePolicy
     */
    constructor(response: Foundation.URLResponse, data: Foundation.Data, userInfo: , storagePolicy: Foundation.URLCache.StoragePolicy);
    /**
     * The URL response object associated with the instance.
     */
    response: Foundation.URLResponse
    /**
     * The cached response’s data.
     */
    data: Foundation.Data
    /**
     * The cached response’s user info dictionary.
     */
    userInfo: 
    /**
     * The cached response’s storage policy.
     */
    storagePolicy: Foundation.URLCache.StoragePolicy
    /**
     * Creates a cached URL response instance with a given server response, data, user-info dictionary, and storage policy.
     */
    constructor();
}