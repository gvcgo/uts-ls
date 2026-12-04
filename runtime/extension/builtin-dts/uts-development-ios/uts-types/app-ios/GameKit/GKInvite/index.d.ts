import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as GameKit from 'GameKit';

/**
 * An invitation to join a match sent to the local player from another player. 
 */
export class GKInvite extends ObjectiveC.NSObject{
    /**
     * The player who sends the invitation.
     */
    sender: GameKit.GKPlayer
    /**
     * A Boolean value that indicates whether you host the game on your own servers.
     */
    isHosted: Swift.Bool
    /**
     * The player group for the match.
     */
    playerGroup: Swift.Int
    /**
     * The player attributes for the match. 
     */
    playerAttributes: Swift.UInt32
    /**
     * The identifier for the player who sends the invitation.
     */
    inviter: Swift.String
    constructor();
}