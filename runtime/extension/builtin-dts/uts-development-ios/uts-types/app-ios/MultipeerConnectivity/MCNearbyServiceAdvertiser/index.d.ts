import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as MultipeerConnectivity from 'MultipeerConnectivity';

/**
 * The 
 class publishes an advertisement for a specific service that your app provides through the Multipeer Connectivity framework and notifies its delegate about invitations from nearby peers.
 */
export class MCNearbyServiceAdvertiser extends ObjectiveC.NSObject{
    /**
     * Initializes an advertiser object.
     * @paramLabel peer
     * @paramLabel discoveryInfo
     * @paramLabel serviceType
     */
    constructor(peer: MultipeerConnectivity.MCPeerID, discoveryInfo: , serviceType: Swift.String);
    /**
     * Begins advertising the service provided by a local peer.
     */
    startAdvertisingPeer(): void;
    /**
     * Stops advertising the service provided by a local peer.
     */
    stopAdvertisingPeer(): void;
    /**
     * The delegate object that handles advertising-related events.
     */
    delegate: MultipeerConnectivity.MCNearbyServiceAdvertiserDelegate
    /**
     * The local peer ID for this instance.
     */
    myPeerID: MultipeerConnectivity.MCPeerID
    /**
     * The 
 dictionary passed when this object was initialized.
     */
    discoveryInfo: 
    /**
     * The service type that your app is advertising
     */
    serviceType: Swift.String
    /**
     * Initializes an advertiser object.
     */
    constructor();
}