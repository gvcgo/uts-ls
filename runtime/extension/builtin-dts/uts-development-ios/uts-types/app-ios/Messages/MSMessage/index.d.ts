import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as Messages from 'Messages';

/**
 * A custom message object.
 */
export class MSMessage extends ObjectiveC.NSObject{
    /**
     * Initializes a new message that is part of the provided session.
     */
    constructor();
    /**
     * Initializes a new message that is part of the provided session.
     * @paramLabel session
     */
    constructor(session: Messages.MSSession);
    /**
     * The session that this message belongs to.
     */
    session: Messages.MSSession
    /**
     * A Boolean value that indicates whether the message is pending or whether it has been sent or received.
     */
    isPending: Swift.Bool
    /**
     * A UUID identifying the participant that sent the message.
     */
    senderParticipantIdentifier: Foundation.UUID
    /**
     * A layout object that defines the message’s appearance.
     */
    layout: Messages.MSMessageLayout
    /**
     * A URL that encodes data to be transmitted with the message.
     */
    url: Foundation.URL
    /**
     * A Boolean value that determines whether the message should expire after being read.
     */
    shouldExpire: Swift.Bool
    /**
     * A localized string that describes the message.
     */
    accessibilityLabel: Swift.String
    /**
     * A succinct description of the message.
     */
    summaryText: Swift.String
    /**
     * An error object describing why the system failed to send the message.
     */
    error: Error
}