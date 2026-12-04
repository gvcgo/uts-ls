import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as NetworkExtension from 'NetworkExtension';

/**
 * The principal class for a packet tunnel provider app extension.
 */
export class NEPacketTunnelProvider extends NetworkExtension.NETunnelProvider{
    /**
     * Start the network tunnel.
     * @paramLabel options
     * @paramLabel completionHandler
     */
    startTunnel(options: , completionHandler: (param0: (Error))=> void): void;
    /**
     * Start the network tunnel.
     * @paramLabel options
     */
    startTunnel(options: ): void;
    /**
     * Stop the network tunnel.
     * @paramLabel with
     * @paramLabel completionHandler
     */
    stopTunnel(_with: NetworkExtension.NEProviderStopReason, completionHandler: (param0: void)=> void): void;
    /**
     * Stop the network tunnel.
     * @paramLabel with
     */
    stopTunnel(_with: NetworkExtension.NEProviderStopReason): void;
    /**
     * Stop the network tunnel from the Packet Tunnel Provider.
     * @paramLabel _
     */
    cancelTunnelWithError(param1: Error): void;
    /**
     * A 
 object which is used to receive IP packets routed to the tunnel’s virtual interface and inject IP packets into the networking stack via the tunnel’s virtual interface.
     */
    packetFlow: NetworkExtension.NEPacketTunnelFlow
    /**
     * Create a TCP connection through the current tunnel.
     * @paramLabel to
     * @paramLabel enableTLS
     * @paramLabel tlsParameters
     * @paramLabel delegate
     */
    createTCPConnectionThroughTunnel(to: NetworkExtension.NWEndpoint, enableTLS: Swift.Bool, tlsParameters: NetworkExtension.NWTLSParameters, delegate: any): NetworkExtension.NWTCPConnection;
    /**
     * Create a UDP session through the current tunnel.
     * @paramLabel to
     * @paramLabel from
     */
    createUDPSessionThroughTunnel(to: NetworkExtension.NWEndpoint, from: NetworkExtension.NWHostEndpoint): NetworkExtension.NWUDPSession;
    constructor();
}