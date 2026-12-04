import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as MultipeerConnectivity from 'MultipeerConnectivity';

/**
 * Searches (by service type) for services offered by nearby devices using infrastructure Wi-Fi, peer-to-peer Wi-Fi, and Bluetooth (in iOS) or Ethernet (in macOS and tvOS), and provides the ability to easily invite those devices to a Multipeer Connectivity session (
).
 */
export class MCNearbyServiceBrowser extends ObjectiveC.NSObject{
    /**
     * Initializes the nearby service browser object.
     * @paramLabel peer
     * @paramLabel serviceType
     */
    constructor(peer: MultipeerConnectivity.MCPeerID, serviceType: Swift.String);
    /**
     * Starts browsing for peers.
     */
    startBrowsingForPeers(): void;
    /**
     * Stops browsing for peers.
     */
    stopBrowsingForPeers(): void;
    /**
     * Invites a discovered peer to join a Multipeer Connectivity session.
     * @paramLabel _
     * @paramLabel to
     * @paramLabel withContext
     * @paramLabel timeout
     */
    invitePeer(param1: MultipeerConnectivity.MCPeerID, to: MultipeerConnectivity.MCSession, withContext: Foundation.Data, timeout: Swift.Double): void;
    /**
     * The delegate object that handles browser-related events.
     */
    delegate: MultipeerConnectivity.MCNearbyServiceBrowserDelegate
    /**
     * The local peer ID for this instance.
     */
    myPeerID: MultipeerConnectivity.MCPeerID
    /**
     * The service type to browse for.
     */
    serviceType: Swift.String
    /**
     * Initializes the nearby service browser object.
     */
    constructor();
}