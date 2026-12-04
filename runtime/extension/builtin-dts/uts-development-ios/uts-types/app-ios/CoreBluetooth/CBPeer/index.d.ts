import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';

/**
 * An object that represents a remote device.
 */
export class CBPeer extends ObjectiveC.NSObject{
    /**
     * The UUID associated with the peer.
     */
    identifier: Foundation.UUID
}