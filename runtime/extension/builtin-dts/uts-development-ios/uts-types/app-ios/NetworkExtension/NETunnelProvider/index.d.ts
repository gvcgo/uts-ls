import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as NetworkExtension from 'NetworkExtension';
import * as Foundation from 'Foundation';

/**
 * An abstract base class shared by NEPacketTunnelProvider and NEAppProxyProvider.
 */
export class NETunnelProvider extends NetworkExtension.NEProvider{
    /**
     * Handle messages sent by the tunnel provider extension’s containing app.
     * @paramLabel _
     * @paramLabel completionHandler
     */
    handleAppMessage(param1: Foundation.Data, completionHandler: (param0: (Foundation.Data))=> void): void;
    /**
     * Handle messages sent by the tunnel provider extension’s containing app.
     * @paramLabel _
     */
    handleAppMessage(param1: Foundation.Data): Foundation.Data;
    /**
     * Specify the network settings for the current tunneling session.
     * @paramLabel _
     * @paramLabel completionHandler
     */
    setTunnelNetworkSettings(param1: NetworkExtension.NETunnelNetworkSettings, completionHandler: (param0: (Error))=> void): void;
    /**
     * Specify the network settings for the current tunneling session.
     * @paramLabel _
     */
    setTunnelNetworkSettings(param1: NetworkExtension.NETunnelNetworkSettings): void;
    /**
     * The configuration of the current tunneling session.
     */
    protocolConfiguration: NetworkExtension.NEVPNProtocol
    /**
     * The app rules dictating which apps will use the current tunneling session.
     */
    appRules: NetworkExtension.NEAppRule[]
    /**
     * The method by which network traffic is routed to the tunnel.
     */
    routingMethod: NetworkExtension.NETunnelProviderRoutingMethod
    /**
     * Indicate to the system that the tunnel is being re-established.
     */
    reasserting: Swift.Bool
    constructor();
}