export * from "./Attribution"
export * from "./NetworkServiceType"
export * from "./CachePolicy"

import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

/**
 * A representation of a URL load request that you use when you need reference semantics or other Foundation-specific behavior.
 */
export class NSURLRequest extends ObjectiveC.NSObject{
    /**
     * A Boolean value indicating whether the 
 implements the 
 protocol.
     */
    static supportsSecureCoding: Swift.Bool
    /**
     * Creates a URL request with the specified URL, cache policy, and timeout values.
     * @paramLabel url
     */
    constructor(url: Foundation.URL);
    /**
     * Creates a URL request with the specified URL, cache policy, and timeout values.
     * @paramLabel url
     * @paramLabel cachePolicy
     * @paramLabel timeoutInterval
     */
    constructor(url: Foundation.URL, cachePolicy: Foundation.NSURLRequest.CachePolicy, timeoutInterval: Swift.Double);
    /**
     * The URL being requested.
     */
    url: Foundation.URL
    /**
     * The request’s cache policy.
     */
    cachePolicy: Foundation.NSURLRequest.CachePolicy
    /**
     * The request’s timeout interval, in seconds.
     */
    timeoutInterval: Swift.Double
    /**
     * The main document URL associated with the request.
     */
    mainDocumentURL: Foundation.URL
    /**
     * The network service type of the request.
     */
    networkServiceType: Foundation.NSURLRequest.NetworkServiceType
    /**
     * A Boolean value that indicates whether the request is allowed to use the cellular radio (if present).
     */
    allowsCellularAccess: Swift.Bool
    /**
     * A Boolean value that indicates whether connections may use a network interface that the system considers expensive.
     */
    allowsExpensiveNetworkAccess: Swift.Bool
    /**
     * A Boolean value that indicates whether connections may use the network when the user has specified Low Data Mode.
     */
    allowsConstrainedNetworkAccess: Swift.Bool
    assumesHTTP3Capable: Swift.Bool
    /**
     * The entity that initiates the network request.
     */
    attribution: Foundation.NSURLRequest.Attribution
    requiresDNSSECValidation: Swift.Bool
    /**
     * Creates a URL request with the specified URL, cache policy, and timeout values.
     */
    constructor();
    /**
     * The HTTP request method.
     */
    httpMethod: Swift.String
    /**
     * A dictionary containing all of the HTTP header fields for a request.
     */
    allHTTPHeaderFields: 
    /**
     * Returns the value of the specified HTTP header field.
     * @paramLabel forHTTPHeaderField
     */
    value(forHTTPHeaderField: Swift.String): Swift.String;
    /**
     * The request body.
     */
    httpBody: Foundation.Data
    /**
     * The request body as an input stream.
     */
    httpBodyStream: Foundation.InputStream
    /**
     * A Boolean value that indicates whether the default cookie handling will be used for this request.
     */
    httpShouldHandleCookies: Swift.Bool
    /**
     * A Boolean value that indicates whether the request should continue transmitting data before receiving a response from an earlier transmission.
     */
    httpShouldUsePipelining: Swift.Bool
}