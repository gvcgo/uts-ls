import * as ObjectiveC from 'ObjectiveC';
import * as Security from 'Security';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * An object that encapsualtes the performance metrics collected by the URL Loading System during the execution of a session task.
 */
export class URLSessionTaskTransactionMetrics extends ObjectiveC.NSObject{
    /**
     * The transaction request.
     */
    request: Foundation.URLRequest
    /**
     * The transaction response.
     */
    response: Foundation.URLResponse
    /**
     * The time when the task started fetching the resource, from the server or locally. 
     */
    fetchStartDate: Foundation.Date
    /**
     * The time immediately before the task started the name lookup for the resource.
     */
    domainLookupStartDate: Foundation.Date
    /**
     * The time after the name lookup was completed.
     */
    domainLookupEndDate: Foundation.Date
    /**
     * The time immediately before the task started establishing a TCP connection to the server.
     */
    connectStartDate: Foundation.Date
    /**
     * The time immediately before the task started the TLS security handshake to secure the current connection.
     */
    secureConnectionStartDate: Foundation.Date
    /**
     * The time immediately after the security handshake completed.
     */
    secureConnectionEndDate: Foundation.Date
    /**
     * The time immediately after the task finished establishing the connection to the server.
     */
    connectEndDate: Foundation.Date
    /**
     * The time immediately before the task started requesting the resource, regardless of whether it is retrieved from the server or local resources.
     */
    requestStartDate: Foundation.Date
    /**
     * The time immediately after the task finished requesting the resource, regardless of whether it was retrieved from the server or local resources.
     */
    requestEndDate: Foundation.Date
    /**
     * The time immediately after the task received the first byte of the response from the server or from local resources.
     */
    responseStartDate: Foundation.Date
    /**
     * The time immediately after the task received the last byte of the resource.
     */
    responseEndDate: Foundation.Date
    /**
     * The network protocol used to fetch the resource.
     */
    networkProtocolName: Swift.String
    /**
     * A Boolean value that indicastes whether the task used a proxy connection to fetch the resource.
     */
    isProxyConnection: Swift.Bool
    /**
     * A Boolean value that indicates whether the task used a persistent connection to fetch the resource.
     */
    isReusedConnection: Swift.Bool
    /**
     * A value that indicates whether the resource was loaded, pushed, or retrieved from the local cache.
     */
    resourceFetchType: Foundation.URLSessionTaskMetrics.ResourceFetchType
    /**
     * The number of bytes transferred for the request header.
     */
    countOfRequestHeaderBytesSent: Swift.Int64
    /**
     * The number of bytes transferred for the request body.
     */
    countOfRequestBodyBytesSent: Swift.Int64
    /**
     * The size of the upload body data, file, or stream, in bytes.
     */
    countOfRequestBodyBytesBeforeEncoding: Swift.Int64
    /**
     * The number of bytes transferred for the response header.
     */
    countOfResponseHeaderBytesReceived: Swift.Int64
    /**
     * The number of bytes transferred for the response body.
     */
    countOfResponseBodyBytesReceived: Swift.Int64
    /**
     * The size of data delivered to your delegate or completion handler.
     */
    countOfResponseBodyBytesAfterDecoding: Swift.Int64
    /**
     * The IP address string of the local interface for the connection.
     */
    localAddress: Swift.String
    /**
     * The IP address string of the remote interface for the connection.
     */
    remoteAddress: Swift.String
    /**
     * A Boolean value that indicates whether the connection operates over a cellular interface.
     */
    isCellular: Swift.Bool
    /**
     * A Boolean value that indicates whether the connection operates over an expensive interface.
     */
    isExpensive: Swift.Bool
    /**
     * A Boolean value that indicates whether the connection operates over an interface marked as constrained.
     */
    isConstrained: Swift.Bool
    /**
     * A Boolean value that indicates whether the connection uses a successfully negotiated multipath protocol.
     */
    isMultipath: Swift.Bool
    domainResolutionProtocol: Foundation.URLSessionTaskMetrics.DomainResolutionProtocol
    /**
     * Creates a transaction metrics instance.
     */
    constructor();
    /**
     * Creates a new transaction metrics instance.
     */
    static new(): URLSessionTaskTransactionMetrics;
    /**
     * The port number of the local interface for the connection.
     */
    localPort: Swift.Int
    /**
     * The port number of the remote interface for the connection.
     */
    remotePort: Swift.Int
    /**
     * The TLS protocol version the task negotiated with the endpoint for the connection.
     */
    negotiatedTLSProtocolVersion: Security.tls_protocol_version_t
    /**
     * The TLS cipher suite the task negotiated with the endpoint for the connection.
     */
    negotiatedTLSCipherSuite: Security.tls_ciphersuite_t
}