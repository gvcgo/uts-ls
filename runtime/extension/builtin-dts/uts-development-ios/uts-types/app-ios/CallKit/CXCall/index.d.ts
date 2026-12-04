import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * A telephony call.
 */
export class CXCall extends ObjectiveC.NSObject{
    /**
     * The unique identifier for the call.
     */
    uuid: Foundation.UUID
    /**
     * A Boolean value that indicates whether the call is outgoing.
     */
    isOutgoing: Swift.Bool
    /**
     * A Boolean value that indicates whether the call is on hold.
     */
    isOnHold: Swift.Bool
    /**
     * A Boolean value that indicates whether the call has connected.
     */
    hasConnected: Swift.Bool
    /**
     * A Boolean value that indicates whether the call has ended.
     */
    hasEnded: Swift.Bool
}