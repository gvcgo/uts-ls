import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as MultipeerConnectivity from 'MultipeerConnectivity';

/**
 * The 
 protocol describes the methods that the delegate object for an 
 instance can implement for handling events from the 
 class.
 */
export interface MCNearbyServiceAdvertiserDelegate<MCNearbyServiceAdvertiserDelegate> extends NSObjectProtocol{
    /**
     * Called when an invitation to join a session is received from a nearby peer.
     * @paramLabel _
     * @paramLabel didReceiveInvitationFromPeer
     * @paramLabel withContext
     * @paramLabel invitationHandler
     */
    advertiser<MCNearbyServiceAdvertiserDelegate>(param1: MultipeerConnectivity.MCNearbyServiceAdvertiser, didReceiveInvitationFromPeer: MultipeerConnectivity.MCPeerID, withContext: Foundation.Data, invitationHandler: (param0: [Swift.Bool, MultipeerConnectivity.MCSession])=> void): void;
    /**
     * Called when an invitation to join a session is received from a nearby peer.
     * @paramLabel _
     * @paramLabel didNotStartAdvertisingPeer
     */
    advertiser<MCNearbyServiceAdvertiserDelegate>(param1: MultipeerConnectivity.MCNearbyServiceAdvertiser, didNotStartAdvertisingPeer: Error): void;
}