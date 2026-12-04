import * as MultipeerConnectivity from 'MultipeerConnectivity';

/**
 * The 
 protocol defines methods that a 
 object’s delegate can implement to handle browser-related events.
 */
export interface MCNearbyServiceBrowserDelegate<MCNearbyServiceBrowserDelegate> extends NSObjectProtocol{
    /**
     * Called when a nearby peer is lost.
     * @paramLabel _
     * @paramLabel foundPeer
     * @paramLabel withDiscoveryInfo
     */
    browser<MCNearbyServiceBrowserDelegate>(param1: MultipeerConnectivity.MCNearbyServiceBrowser, foundPeer: MultipeerConnectivity.MCPeerID, withDiscoveryInfo: ): void;
    /**
     * Called when a nearby peer is lost.
     * @paramLabel _
     * @paramLabel lostPeer
     */
    browser<MCNearbyServiceBrowserDelegate>(param1: MultipeerConnectivity.MCNearbyServiceBrowser, lostPeer: MultipeerConnectivity.MCPeerID): void;
    /**
     * Called when a nearby peer is lost.
     * @paramLabel _
     * @paramLabel didNotStartBrowsingForPeers
     */
    browser<MCNearbyServiceBrowserDelegate>(param1: MultipeerConnectivity.MCNearbyServiceBrowser, didNotStartBrowsingForPeers: Error): void;
}