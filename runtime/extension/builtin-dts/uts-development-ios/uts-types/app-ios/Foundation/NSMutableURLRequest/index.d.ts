import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * A mutable URL load request that bridges to 
 and you use when you need reference semantics or other Foundation-specific behavior.
 */
export class NSMutableURLRequest extends Foundation.NSURLRequest{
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
     * The main document URL.
     */
    mainDocumentURL: Foundation.URL
    /**
     * The network service type of the connection.
     */
    networkServiceType: Foundation.NSURLRequest.NetworkServiceType
    /**
     * A Boolean value that indicates whether a connection can use the device’s cellular network (if present).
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
     * @paramLabel url
     */
    constructor(url: Foundation.URL);
    /**
     * @paramLabel url
     * @paramLabel cachePolicy
     * @paramLabel timeoutInterval
     */
    constructor(url: Foundation.URL, cachePolicy: Foundation.NSURLRequest.CachePolicy, timeoutInterval: Swift.Double);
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
     * Sets a value for the header field.
     * @paramLabel _
     * @paramLabel forHTTPHeaderField
     */
    setValue(param1: Swift.String, forHTTPHeaderField: Swift.String): void;
    /**
     * Adds a value to the header field.
     * @paramLabel _
     * @paramLabel forHTTPHeaderField
     */
    addValue(param1: Swift.String, forHTTPHeaderField: Swift.String): void;
    /**
     * The request body.
     */
    httpBody: Foundation.Data
    /**
     * The request body as an input stream.
     */
    httpBodyStream: Foundation.InputStream
    /**
     * A Boolean value that indicates whether the request should use the default cookie handling for the request.
     */
    httpShouldHandleCookies: Swift.Bool
    /**
     * A Boolean value that indicates whether the request can continue transmitting data before receiving a response from an earlier transmission.
     */
    httpShouldUsePipelining: Swift.Bool
}