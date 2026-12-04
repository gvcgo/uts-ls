import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as MultipeerConnectivity from 'MultipeerConnectivity';

/**
 * An 
 object enables and manages communication among all peers in a Multipeer Connectivity session.
 */
export class MCSession extends ObjectiveC.NSObject{
    /**
     * Creates a Multipeer Connectivity session, providing security information.
     * @paramLabel peer
     */
    constructor(peer: MultipeerConnectivity.MCPeerID);
    /**
     * Creates a Multipeer Connectivity session, providing security information.
     * @paramLabel peer
     * @paramLabel securityIdentity
     * @paramLabel encryptionPreference
     */
    constructor(peer: MultipeerConnectivity.MCPeerID, securityIdentity: any[], encryptionPreference: MultipeerConnectivity.MCEncryptionPreference);
    /**
     * Sends a message encapsulated in a 
 instance to nearby peers.
     * @paramLabel _
     * @paramLabel toPeers
     * @paramLabel with
     */
    send(param1: Foundation.Data, toPeers: MultipeerConnectivity.MCPeerID[], _with: MultipeerConnectivity.MCSessionSendDataMode): void;
    /**
     * Disconnects the local peer from the session.
     */
    disconnect(): void;
    /**
     * Sends the contents of a URL to a peer.
     * @paramLabel at
     * @paramLabel withName
     * @paramLabel toPeer
     * @paramLabel withCompletionHandler
     */
    sendResource(at: Foundation.URL, withName: Swift.String, toPeer: MultipeerConnectivity.MCPeerID, withCompletionHandler: (param0: (Error))=> void): Foundation.Progress;
    /**
     * Opens a byte stream to a nearby peer.
     * @paramLabel withName
     * @paramLabel toPeer
     */
    startStream(withName: Swift.String, toPeer: MultipeerConnectivity.MCPeerID): Foundation.OutputStream;
    /**
     * The delegate object that handles session-related events.
     */
    delegate: MultipeerConnectivity.MCSessionDelegate
    /**
     * A local identifier that represents the device on which your app is currently running.
     */
    myPeerID: MultipeerConnectivity.MCPeerID
    /**
     * The security identity of the local peer.
     */
    securityIdentity: any[]
    /**
     * A value indicating whether the connection prefers encrypted connections, unencrypted connections, or has no preference.
     */
    encryptionPreference: MultipeerConnectivity.MCEncryptionPreference
    /**
     * An array of all peers that are currently connected to this session.
     */
    connectedPeers: MultipeerConnectivity.MCPeerID[]
    /**
     * Creates a Multipeer Connectivity session, providing security information.
     */
    constructor();
    /**
     * Obtains connection data for the specified peer.
     * @paramLabel forPeer
     * @paramLabel withCompletionHandler
     */
    nearbyConnectionData(forPeer: MultipeerConnectivity.MCPeerID, withCompletionHandler: (param0: [Foundation.Data, Error])=> void): void;
    /**
     * Obtains connection data for the specified peer.
     * @paramLabel forPeer
     */
    nearbyConnectionData(forPeer: MultipeerConnectivity.MCPeerID): Foundation.Data;
    /**
     * Call this method to connect a peer to the session when using your own service discovery code instead of an  
 or 
 object.
     * @paramLabel _
     * @paramLabel withNearbyConnectionData
     */
    connectPeer(param1: MultipeerConnectivity.MCPeerID, withNearbyConnectionData: Foundation.Data): void;
    /**
     * Cancels an attempt to connect to a peer.
     * @paramLabel _
     */
    cancelConnectPeer(param1: MultipeerConnectivity.MCPeerID): void;
}