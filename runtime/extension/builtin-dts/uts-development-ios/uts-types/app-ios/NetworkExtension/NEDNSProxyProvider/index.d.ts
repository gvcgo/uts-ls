import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as NetworkExtension from 'NetworkExtension';

/**
 * The principal class for a DNS proxy provider app extension.
 */
export class NEDNSProxyProvider extends NetworkExtension.NEProvider{
    /**
     * Starts the DNS proxy.
     * @paramLabel options
     * @paramLabel completionHandler
     */
    startProxy(options: , completionHandler: (param0: (Error))=> void): void;
    /**
     * Starts the DNS proxy.
     * @paramLabel options
     */
    startProxy(options: ): void;
    /**
     * Stops the DNS proxy.
     * @paramLabel with
     * @paramLabel completionHandler
     */
    stopProxy(_with: NetworkExtension.NEProviderStopReason, completionHandler: (param0: void)=> void): void;
    /**
     * Stops the DNS proxy.
     * @paramLabel with
     */
    stopProxy(_with: NetworkExtension.NEProviderStopReason): void;
    /**
     * Cancels the DNS proxy.
     * @paramLabel _
     */
    cancelProxyWithError(param1: Error): void;
    /**
     * Handles a new flow of DNS traffic.
     * @paramLabel _
     */
    handleNewFlow(param1: NetworkExtension.NEAppProxyFlow): Swift.Bool;
    /**
     * Handles a new flow of UDP traffic.
     * @paramLabel _
     * @paramLabel initialRemoteEndpoint
     */
    handleNewUDPFlow(param1: NetworkExtension.NEAppProxyUDPFlow, initialRemoteEndpoint: NetworkExtension.NWEndpoint): Swift.Bool;
    /**
     * The current system DNS settings.
     */
    systemDNSSettings: NetworkExtension.NEDNSSettings[]
    constructor();
}