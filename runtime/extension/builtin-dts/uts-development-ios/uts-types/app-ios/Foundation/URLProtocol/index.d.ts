import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * An abstract class that handles the loading of protocol-specific URL data.
 */
export class URLProtocol extends ObjectiveC.NSObject{
    /**
     * Creates a URL protocol instance to handle the task.
     * @paramLabel request
     * @paramLabel cachedResponse
     * @paramLabel client
     */
    constructor(request: Foundation.URLRequest, cachedResponse: Foundation.CachedURLResponse, client: Foundation.URLProtocolClient);
    /**
     * The object the protocol uses to communicate with the URL loading system.
     */
    client: Foundation.URLProtocolClient
    /**
     * The protocol’s request.
     */
    request: Foundation.URLRequest
    /**
     * The protocol’s cached response.
     */
    cachedResponse: Foundation.CachedURLResponse
    /**
     * Determines whether the protocol subclass can handle the specified task.
     * @paramLabel with
     */
    static canInit(_with: Foundation.URLRequest): Swift.Bool;
    /**
     * Returns a canonical version of the specified request.
     * @paramLabel for
     */
    static canonicalRequest(_for: Foundation.URLRequest): Foundation.URLRequest;
    /**
     * A Boolean value indicating whether two requests are equivalent for cache purposes.
     * @paramLabel _
     * @paramLabel to
     */
    static requestIsCacheEquivalent(param1: Foundation.URLRequest, to: Foundation.URLRequest): Swift.Bool;
    /**
     * Starts protocol-specific loading of the request.
     */
    startLoading(): void;
    /**
     * Stops protocol-specific loading of the request.
     */
    stopLoading(): void;
    /**
     * Fetches the property associated with the specified key in the specified request.
     * @paramLabel forKey
     * @paramLabel in
     */
    static property(forKey: Swift.String, _in: Foundation.URLRequest): any;
    /**
     * Sets the property associated with the specified key in the specified request.
     * @paramLabel _
     * @paramLabel forKey
     * @paramLabel in
     */
    static setProperty(param1: any, forKey: Swift.String, _in: Foundation.NSMutableURLRequest): void;
    /**
     * Removes the property associated with the specified key in the specified request.
     * @paramLabel forKey
     * @paramLabel in
     */
    static removeProperty(forKey: Swift.String, _in: Foundation.NSMutableURLRequest): void;
    /**
     * Attempts to register a subclass of 
, making it visible to the URL loading system.
     * @paramLabel _
     */
    static registerClass(param1: Swift.AnyObject.Type): Swift.Bool;
    /**
     * Unregisters the specified subclass of 
.
     * @paramLabel _
     */
    static unregisterClass(param1: Swift.AnyObject.Type): void;
    /**
     * Creates a URL protocol instance to handle the task.
     */
    constructor();
    /**
     * Determines whether the protocol subclass can handle the specified task.
     * @paramLabel with
     */
    static canInit(_with: Foundation.URLSessionTask): Swift.Bool;
    /**
     * Creates a URL protocol instance to handle the task.
     * @paramLabel task
     * @paramLabel cachedResponse
     * @paramLabel client
     */
    constructor(task: Foundation.URLSessionTask, cachedResponse: Foundation.CachedURLResponse, client: Foundation.URLProtocolClient);
    /**
     * The protocol’s task.
     */
    task: Foundation.URLSessionTask
}