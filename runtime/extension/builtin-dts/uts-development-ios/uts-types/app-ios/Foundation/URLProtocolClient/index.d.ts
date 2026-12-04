import * as Foundation from 'Foundation';

/**
 * The interface used by 
 subclasses to communicate with the URL Loading System.
 */
export interface URLProtocolClient<URLProtocolClient> extends NSObjectProtocol{
    /**
     * Tells the client that the protocol implementation has loaded some data.
     * @paramLabel _
     * @paramLabel wasRedirectedTo
     * @paramLabel redirectResponse
     */
    urlProtocol<URLProtocolClient>(param1: Foundation.URLProtocol, wasRedirectedTo: Foundation.URLRequest, redirectResponse: Foundation.URLResponse): void;
    /**
     * Tells the client that the protocol implementation has loaded some data.
     * @paramLabel _
     * @paramLabel cachedResponseIsValid
     */
    urlProtocol<URLProtocolClient>(param1: Foundation.URLProtocol, cachedResponseIsValid: Foundation.CachedURLResponse): void;
    /**
     * Tells the client that the protocol implementation has loaded some data.
     * @paramLabel _
     * @paramLabel didReceive
     * @paramLabel cacheStoragePolicy
     */
    urlProtocol<URLProtocolClient>(param1: Foundation.URLProtocol, didReceive: Foundation.URLResponse, cacheStoragePolicy: Foundation.URLCache.StoragePolicy): void;
    /**
     * Tells the client that the protocol implementation has loaded some data.
     * @paramLabel _
     * @paramLabel didLoad
     */
    urlProtocol<URLProtocolClient>(param1: Foundation.URLProtocol, didLoad: Foundation.Data): void;
    /**
     * Tells the client that the protocol implementation has finished loading.
     * @paramLabel _
     */
    urlProtocolDidFinishLoading<URLProtocolClient>(param1: Foundation.URLProtocol): void;
    /**
     * Tells the client that the protocol implementation has loaded some data.
     * @paramLabel _
     * @paramLabel didFailWithError
     */
    urlProtocol<URLProtocolClient>(param1: Foundation.URLProtocol, didFailWithError: Error): void;
    /**
     * Tells the client that the protocol implementation has loaded some data.
     * @paramLabel _
     * @paramLabel didReceive
     */
    urlProtocol<URLProtocolClient>(param1: Foundation.URLProtocol, didReceive: Foundation.URLAuthenticationChallenge): void;
    /**
     * Tells the client that the protocol implementation has loaded some data.
     * @paramLabel _
     * @paramLabel didCancel
     */
    urlProtocol<URLProtocolClient>(param1: Foundation.URLProtocol, didCancel: Foundation.URLAuthenticationChallenge): void;
}