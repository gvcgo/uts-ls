import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * A URL load request that is independent of protocol or URL scheme.
 */
export class URLRequest{
    /**
     * Creates and initializes a URL request with the given URL, cache policy, and timeout interval.
     * @paramLabel url
     * @paramLabel cachePolicy
     * @paramLabel timeoutInterval
     */
    constructor(url: Foundation.URL, cachePolicy: Foundation.NSURLRequest.CachePolicy, timeoutInterval: Swift.Double);
    /**
     * The URL of the request.
     */
    url: Foundation.URL
    /**
     * The request’s cache policy.
     */
    cachePolicy: Foundation.NSURLRequest.CachePolicy
    /**
     * The timeout interval of the request.
     */
    timeoutInterval: Swift.Double
    /**
     * The main document URL associated with this request.
     */
    mainDocumentURL: Foundation.URL
    /**
     * The service type associated with this request.
     */
    networkServiceType: Foundation.NSURLRequest.NetworkServiceType
    /**
     * A Boolean value indicating whether the request is allowed to use the built-in cellular radios to satisfy the request.
     */
    allowsCellularAccess: Swift.Bool
    /**
     * A Boolean value that indicates whether connections may use a network interface that the system considers expensive.
     */
    allowsExpensiveNetworkAccess: Swift.Bool
    /**
     * A Boolean value that indicates whether the request may use the network when the user has specified Low Data Mode.
     */
    allowsConstrainedNetworkAccess: Swift.Bool
    assumesHTTP3Capable: Swift.Bool
    /**
     * The entity that initiates the network request.
     */
    attribution: Foundation.NSURLRequest.Attribution
    requiresDNSSECValidation: Swift.Bool
    /**
     * The HTTP request method.
     */
    httpMethod: Swift.String
    /**
     * A dictionary containing all of the HTTP header fields for a request.
     */
    allHTTPHeaderFields: 
    /**
     * Retrieves a header value.
     * @paramLabel forHTTPHeaderField
     */
    value(forHTTPHeaderField: Swift.String): Swift.String;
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
     * The data sent as the message body of a request, such as for an HTTP POST request.
     */
    httpBody: Foundation.Data
    /**
     * The stream used to deliver the HTTP body.
     */
    httpBodyStream: Foundation.InputStream
    /**
     * A Boolean value indicating whether cookies will be sent with and set for this request.
     */
    httpShouldHandleCookies: Swift.Bool
    /**
     * A Boolean value indicating whether the request should transmit before the previous response is received.
     */
    httpShouldUsePipelining: Swift.Bool
    /**
     * @paramLabel into
     */
    hash(into: Swift.Hasher): void;
    /**
     * The computed hash value for the request.
     */
    hashValue: Swift.Int
    /**
     * A textual description of the request.
     */
    description: Swift.String
    /**
     * A textual description of the request suitable for debugging.
     */
    debugDescription: Swift.String
    /**
     * A mirror that reflects the request.
     */
    customMirror: Swift.Mirror
}