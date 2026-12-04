import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * The interface a net service browser uses to inform a delegate about the state of service discovery.
 */
export interface NetServiceBrowserDelegate<NetServiceBrowserDelegate> extends NSObjectProtocol{
    /**
     * Tells the delegate that a search is commencing.
     * @paramLabel _
     */
    netServiceBrowserWillSearch<NetServiceBrowserDelegate>(param1: Foundation.NetServiceBrowser): void;
    /**
     * Tells the delegate that a search was stopped.
     * @paramLabel _
     */
    netServiceBrowserDidStopSearch<NetServiceBrowserDelegate>(param1: Foundation.NetServiceBrowser): void;
    /**
     * Tells the delegate that a search was not successful.
     * @paramLabel _
     * @paramLabel didNotSearch
     */
    netServiceBrowser<NetServiceBrowserDelegate>(param1: Foundation.NetServiceBrowser, didNotSearch: ): void;
    /**
     * Tells the delegate that a search was not successful.
     * @paramLabel _
     * @paramLabel didFindDomain
     * @paramLabel moreComing
     */
    netServiceBrowser<NetServiceBrowserDelegate>(param1: Foundation.NetServiceBrowser, didFindDomain: Swift.String, moreComing: Swift.Bool): void;
    /**
     * Tells the delegate that a search was not successful.
     * @paramLabel _
     * @paramLabel didFind
     * @paramLabel moreComing
     */
    netServiceBrowser<NetServiceBrowserDelegate>(param1: Foundation.NetServiceBrowser, didFind: Foundation.NetService, moreComing: Swift.Bool): void;
    /**
     * Tells the delegate that a search was not successful.
     * @paramLabel _
     * @paramLabel didRemoveDomain
     * @paramLabel moreComing
     */
    netServiceBrowser<NetServiceBrowserDelegate>(param1: Foundation.NetServiceBrowser, didRemoveDomain: Swift.String, moreComing: Swift.Bool): void;
    /**
     * Tells the delegate that a search was not successful.
     * @paramLabel _
     * @paramLabel didRemove
     * @paramLabel moreComing
     */
    netServiceBrowser<NetServiceBrowserDelegate>(param1: Foundation.NetServiceBrowser, didRemove: Foundation.NetService, moreComing: Swift.Bool): void;
}