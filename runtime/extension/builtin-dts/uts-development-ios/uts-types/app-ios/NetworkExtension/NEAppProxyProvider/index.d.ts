import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as NetworkExtension from 'NetworkExtension';

/**
 * The principal class for an app proxy provider app extension.
 */
export class NEAppProxyProvider extends NetworkExtension.NETunnelProvider{
    /**
     * Start the network proxy.
     * @paramLabel options
     * @paramLabel completionHandler
     */
    startProxy(options: , completionHandler: (param0: (Error))=> void): void;
    /**
     * Start the network proxy.
     * @paramLabel options
     */
    startProxy(options: ): void;
    /**
     * Stop the network proxy.
     * @paramLabel with
     * @paramLabel completionHandler
     */
    stopProxy(_with: NetworkExtension.NEProviderStopReason, completionHandler: (param0: void)=> void): void;
    /**
     * Stop the network proxy.
     * @paramLabel with
     */
    stopProxy(_with: NetworkExtension.NEProviderStopReason): void;
    /**
     * Stop the network proxy from the App Proxy Provider.
     * @paramLabel _
     */
    cancelProxyWithError(param1: Error): void;
    /**
     * Handle a new flow of network data.
     * @paramLabel _
     */
    handleNewFlow(param1: NetworkExtension.NEAppProxyFlow): Swift.Bool;
    /**
     * Handle a new UDP flow of network data.
     * @paramLabel _
     * @paramLabel initialRemoteEndpoint
     */
    handleNewUDPFlow(param1: NetworkExtension.NEAppProxyUDPFlow, initialRemoteEndpoint: NetworkExtension.NWEndpoint): Swift.Bool;
    constructor();
}