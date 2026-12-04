import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as MultipeerConnectivity from 'MultipeerConnectivity';

/**
 * The 
 protocol defines methods that a delegate of the 
 class can implement to handle session-related events. For more information, see 
.
 */
export interface MCSessionDelegate<MCSessionDelegate> extends NSObjectProtocol{
    /**
     * Called to validate the client certificate provided by a peer when the connection is first established.
     * @paramLabel _
     * @paramLabel peer
     * @paramLabel didChange
     */
    session<MCSessionDelegate>(param1: MultipeerConnectivity.MCSession, peer: MultipeerConnectivity.MCPeerID, didChange: MultipeerConnectivity.MCSessionState): void;
    /**
     * Called to validate the client certificate provided by a peer when the connection is first established.
     * @paramLabel _
     * @paramLabel didReceive
     * @paramLabel fromPeer
     */
    session<MCSessionDelegate>(param1: MultipeerConnectivity.MCSession, didReceive: Foundation.Data, fromPeer: MultipeerConnectivity.MCPeerID): void;
    /**
     * Called to validate the client certificate provided by a peer when the connection is first established.
     * @paramLabel _
     * @paramLabel didReceive
     * @paramLabel withName
     * @paramLabel fromPeer
     */
    session<MCSessionDelegate>(param1: MultipeerConnectivity.MCSession, didReceive: Foundation.InputStream, withName: Swift.String, fromPeer: MultipeerConnectivity.MCPeerID): void;
    /**
     * Called to validate the client certificate provided by a peer when the connection is first established.
     * @paramLabel _
     * @paramLabel didStartReceivingResourceWithName
     * @paramLabel fromPeer
     * @paramLabel with
     */
    session<MCSessionDelegate>(param1: MultipeerConnectivity.MCSession, didStartReceivingResourceWithName: Swift.String, fromPeer: MultipeerConnectivity.MCPeerID, _with: Foundation.Progress): void;
    /**
     * Called to validate the client certificate provided by a peer when the connection is first established.
     * @paramLabel _
     * @paramLabel didFinishReceivingResourceWithName
     * @paramLabel fromPeer
     * @paramLabel at
     * @paramLabel withError
     */
    session<MCSessionDelegate>(param1: MultipeerConnectivity.MCSession, didFinishReceivingResourceWithName: Swift.String, fromPeer: MultipeerConnectivity.MCPeerID, at: Foundation.URL, withError: Error): void;
    /**
     * Called to validate the client certificate provided by a peer when the connection is first established.
     * @paramLabel _
     * @paramLabel didReceiveCertificate
     * @paramLabel fromPeer
     * @paramLabel certificateHandler
     */
    session<MCSessionDelegate>(param1: MultipeerConnectivity.MCSession, didReceiveCertificate: any[], fromPeer: MultipeerConnectivity.MCPeerID, certificateHandler: (param0: (Swift.Bool))=> void): void;
}