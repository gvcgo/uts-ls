import * as Foundation from 'Foundation';

/**
 * The interface a net service uses to inform its delegate about the state of the service it offers.
 */
export interface NetServiceDelegate<NetServiceDelegate> extends NSObjectProtocol{
    /**
     * Notifies the delegate that the network is ready to publish the service.
     * @paramLabel _
     */
    netServiceWillPublish<NetServiceDelegate>(param1: Foundation.NetService): void;
    /**
     * Notifies the delegate that a service was successfully published.
     * @paramLabel _
     */
    netServiceDidPublish<NetServiceDelegate>(param1: Foundation.NetService): void;
    /**
     * Called when a client connects to a service managed by Bonjour.
     * @paramLabel _
     * @paramLabel didNotPublish
     */
    netService<NetServiceDelegate>(param1: Foundation.NetService, didNotPublish: ): void;
    /**
     * Notifies the delegate that the network is ready to resolve the service.
     * @paramLabel _
     */
    netServiceWillResolve<NetServiceDelegate>(param1: Foundation.NetService): void;
    /**
     * Informs the delegate that the address for a given service was resolved.
     * @paramLabel _
     */
    netServiceDidResolveAddress<NetServiceDelegate>(param1: Foundation.NetService): void;
    /**
     * Called when a client connects to a service managed by Bonjour.
     * @paramLabel _
     * @paramLabel didNotResolve
     */
    netService<NetServiceDelegate>(param1: Foundation.NetService, didNotResolve: ): void;
    /**
     * Informs the delegate that a 
 or 
 request was stopped.
     * @paramLabel _
     */
    netServiceDidStop<NetServiceDelegate>(param1: Foundation.NetService): void;
    /**
     * Called when a client connects to a service managed by Bonjour.
     * @paramLabel _
     * @paramLabel didUpdateTXTRecord
     */
    netService<NetServiceDelegate>(param1: Foundation.NetService, didUpdateTXTRecord: Foundation.Data): void;
    /**
     * Called when a client connects to a service managed by Bonjour.
     * @paramLabel _
     * @paramLabel didAcceptConnectionWith
     * @paramLabel outputStream
     */
    netService<NetServiceDelegate>(param1: Foundation.NetService, didAcceptConnectionWith: Foundation.InputStream, outputStream: Foundation.OutputStream): void;
}