import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * A network service browser that finds published services on a network using multicast DNS.
 */
export class NetServiceBrowser extends ObjectiveC.NSObject{
    /**
     * Initializes an allocated 
 object.
     */
    constructor();
    /**
     * The delegate object for this instance.
     */
    delegate: Foundation.NetServiceBrowserDelegate
    /**
     * Whether to browse over peer-to-peer Bluetooth and Wi-Fi, if available. 
, by default.
     */
    includesPeerToPeer: Swift.Bool
    /**
     * Adds the receiver to the specified run loop.
     * @paramLabel in
     * @paramLabel forMode
     */
    schedule(_in: Foundation.RunLoop, forMode: Foundation.RunLoop.Mode): void;
    /**
     * Removes the receiver from the specified run loop.
     * @paramLabel from
     * @paramLabel forMode
     */
    remove(from: Foundation.RunLoop, forMode: Foundation.RunLoop.Mode): void;
    /**
     * Initiates a search for domains visible to the host. This method returns immediately.
     */
    searchForBrowsableDomains(): void;
    /**
     * Initiates a search for domains in which the host may register services.
     */
    searchForRegistrationDomains(): void;
    /**
     * Starts a search for services of a particular type within a specific domain.
     * @paramLabel ofType
     * @paramLabel inDomain
     */
    searchForServices(ofType: Swift.String, inDomain: Swift.String): void;
    /**
     * Halts a currently running search or resolution.
     */
    stop(): void;
}