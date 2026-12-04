export * from "./MultipathServiceType"

import * as ObjectiveC from 'ObjectiveC';
import * as Security from 'Security';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * A configuration object that defines behavior and policies for a URL session.
 */
export class URLSessionConfiguration extends ObjectiveC.NSObject{
    /**
     * A default session configuration object.
     */
    static default: Foundation.URLSessionConfiguration
    /**
     * A session configuration that uses no persistent storage for caches, cookies, or credentials.
     */
    static ephemeral: Foundation.URLSessionConfiguration
    /**
     * Creates a session configuration object that allows HTTP and HTTPS uploads or downloads to be performed in the background.
     * @paramLabel withIdentifier
     */
    static background(withIdentifier: Swift.String): Foundation.URLSessionConfiguration;
    /**
     * The background session identifier of the configuration object.
     */
    identifier: Swift.String
    /**
     * A predefined constant that determines when to return a response from the cache.
     */
    requestCachePolicy: Foundation.NSURLRequest.CachePolicy
    /**
     * The timeout interval to use when waiting for additional data.
     */
    timeoutIntervalForRequest: Swift.Double
    /**
     * The maximum amount of time that a resource request should be allowed to take.
     */
    timeoutIntervalForResource: Swift.Double
    /**
     * The type of network service for all tasks within sessions based on this configuration.
     */
    networkServiceType: Foundation.NSURLRequest.NetworkServiceType
    /**
     * A Boolean value that determines whether connections should be made over a cellular network.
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
    requiresDNSSECValidation: Swift.Bool
    /**
     * A Boolean value that indicates whether the session should wait for connectivity to become available, or fail immediately.
     */
    waitsForConnectivity: Swift.Bool
    /**
     * A Boolean value that determines whether background tasks can be scheduled at the discretion of the system for optimal performance.
     */
    isDiscretionary: Swift.Bool
    /**
     * The identifier for the shared container into which files in background URL sessions should be downloaded.
     */
    sharedContainerIdentifier: Swift.String
    /**
     * A Boolean value that indicates whether the app should be resumed or launched in the background when transfers finish.
     */
    sessionSendsLaunchEvents: Swift.Bool
    /**
     * A dictionary containing information about the proxy to use within this session.
     */
    connectionProxyDictionary: 
    /**
     * The minimum TLS protocol to accept during protocol negotiation.
     */
    tlsMinimumSupportedProtocol: Security.SSLProtocol
    /**
     * The maximum TLS protocol version that the client should request when making connections in this session.
     */
    tlsMaximumSupportedProtocol: Security.SSLProtocol
    /**
     * The minimum TLS protocol version that the client should accept when making connections in this session.
     */
    tlsMinimumSupportedProtocolVersion: Security.tls_protocol_version_t
    /**
     * The maximum TLS protocol version that the client should request when making connections in this session.
     */
    tlsMaximumSupportedProtocolVersion: Security.tls_protocol_version_t
    /**
     * A Boolean value that determines whether the session should use HTTP pipelining.
     */
    httpShouldUsePipelining: Swift.Bool
    /**
     * A Boolean value that determines whether requests should contain cookies from the cookie store.
     */
    httpShouldSetCookies: Swift.Bool
    /**
     * A policy constant that determines when cookies should be accepted.
     */
    httpCookieAcceptPolicy: Foundation.HTTPCookie.AcceptPolicy
    /**
     * A dictionary of additional headers to send with requests.
     */
    httpAdditionalHeaders: 
    /**
     * The maximum number of simultaneous connections to make to a given host.
     */
    httpMaximumConnectionsPerHost: Swift.Int
    /**
     * The cookie store for storing cookies within this session.
     */
    httpCookieStorage: Foundation.HTTPCookieStorage
    /**
     * A credential store that provides credentials for authentication.
     */
    urlCredentialStorage: Foundation.URLCredentialStorage
    /**
     * The URL cache for providing cached responses to requests within the session.
     */
    urlCache: Foundation.URLCache
    /**
     * A Boolean value that indicates whether TCP connections should be kept open when the app moves to the background.
     */
    shouldUseExtendedBackgroundIdleMode: Swift.Bool
    /**
     * An array of extra protocol subclasses that handle requests in a session.
     */
    protocolClasses: Swift.AnyObject.Type[]
    /**
     * A service type that specifies the Multipath TCP connection policy for transmitting data over Wi-Fi and cellular interfaces.
     */
    multipathServiceType: Foundation.URLSessionConfiguration.MultipathServiceType
    /**
     * Creates an empty session configuration.
     */
    constructor();
    /**
     * Creates an empty session configuration.
     */
    static new(): URLSessionConfiguration;
    /**
     * Returns a session configuration object that allows HTTP and HTTPS uploads or downloads to be performed in the background.
     * @paramLabel _
     */
    static backgroundSessionConfiguration(param1: Swift.String): Foundation.URLSessionConfiguration;
}