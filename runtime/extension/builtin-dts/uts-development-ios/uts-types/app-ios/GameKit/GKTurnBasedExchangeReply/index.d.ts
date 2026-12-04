import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as GameKit from 'GameKit';

/**
 * Details about a recipient’s response to an exchange request.
 */
export class GKTurnBasedExchangeReply extends ObjectiveC.NSObject{
    /**
     * The participant who replies to the exchange request.
     */
    recipient: GameKit.GKTurnBasedParticipant
    /**
     * A message from the recipient to the sender of the exchange request.
     */
    message: Swift.String
    /**
     * The game-specific data that the recipent provides in the exchange request reply.
     */
    data: Foundation.Data
    /**
     * The date the recipient replies to the exchange request.
     */
    replyDate: Foundation.Date
    constructor();
}