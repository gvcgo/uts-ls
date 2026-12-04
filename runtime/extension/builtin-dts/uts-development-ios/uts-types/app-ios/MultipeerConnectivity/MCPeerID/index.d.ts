import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as MultipeerConnectivity from 'MultipeerConnectivity';

/**
 * An  
 object represents a peer in a multipeer session.
 */
export class MCPeerID extends ObjectiveC.NSObject{
    /**
     * Initializes a peer.
     * @paramLabel displayName
     */
    constructor(displayName: Swift.String);
    /**
     * The display name for this peer.
     */
    displayName: Swift.String
    /**
     * Initializes a peer.
     */
    constructor();
}