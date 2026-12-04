import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as GameKit from 'GameKit';
import * as Swift from 'Swift';

/**
 * Exchange request information sent between participants in a turn-based match.
 */
export class GKTurnBasedExchange extends ObjectiveC.NSObject{
    /**
     * The identifier for the exchange request.
     */
    exchangeID: Swift.String
    /**
     * The participant who sends the exchange request to recipients.
     */
    sender: GameKit.GKTurnBasedParticipant
    /**
     * The participants who receives the exchange request.
     */
    recipients: GameKit.GKTurnBasedParticipant[]
    /**
     * The status of the exchange request.
     */
    status: GameKit.GKTurnBasedExchangeStatus
    /**
     * A localized message from the sender to the recipients of an exchange request.
     */
    message: Swift.String
    /**
     * The game-specific exchange data that GameKit sends to participants.
     */
    data: Foundation.Data
    /**
     * The date that the sender initiates the exchange request.
     */
    sendDate: Foundation.Date
    /**
     * The date that the recipients must reply by before the exchange request times out.
     */
    timeoutDate: Foundation.Date
    /**
     * The date when all recipients of the exchange request reply.
     */
    completionDate: Foundation.Date
    /**
     * The replies from recipients of the exchange request.
     */
    replies: GameKit.GKTurnBasedExchangeReply[]
    /**
     * Cancels an exchange request.
     * @paramLabel withLocalizableMessageKey
     * @paramLabel arguments
     * @paramLabel completionHandler
     */
    cancel(withLocalizableMessageKey: Swift.String, arguments: Swift.String[], completionHandler: (param0: (Error))=> void): void;
    /**
     * Cancels an exchange request.
     * @paramLabel withLocalizableMessageKey
     * @paramLabel arguments
     */
    cancel(withLocalizableMessageKey: Swift.String, arguments: Swift.String[]): void;
    /**
     * Replies to an exchange request on behalf of a recipient.
     * @paramLabel withLocalizableMessageKey
     * @paramLabel arguments
     * @paramLabel data
     * @paramLabel completionHandler
     */
    reply(withLocalizableMessageKey: Swift.String, arguments: Swift.String[], data: Foundation.Data, completionHandler: (param0: (Error))=> void): void;
    /**
     * Replies to an exchange request on behalf of a recipient.
     * @paramLabel withLocalizableMessageKey
     * @paramLabel arguments
     * @paramLabel data
     */
    reply(withLocalizableMessageKey: Swift.String, arguments: Swift.String[], data: Foundation.Data): void;
    constructor();
}