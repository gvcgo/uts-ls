export * from "./Messages"
export * from "./MessageContext"
export * from "./DeliveryMode"

import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as GroupActivities from 'GroupActivities';

/**
 * An object that transfers app-specific data between the devices joined in a group session.
 */
export class GroupSessionMessenger{
    /**
     * The 
 specified at initialization time (defaults to 
).
     */
    deliveryMode: GroupActivities.GroupSessionMessenger.DeliveryMode
    /**
     * Creates a new group session messenger with the specified delivery mode,
 
,
 
and associates it with the specified session object.
     * @paramLabel session
     */
    constructor<Activity>(session: GroupActivities.GroupSession<Activity>);
    /**
     * Creates a new group session messenger with the specified delivery mode,
 
,
 
and associates it with the specified session object.
     * @paramLabel session
     * @paramLabel deliveryMode
     */
    constructor<Activity>(session: GroupActivities.GroupSession<Activity>, deliveryMode: GroupActivities.GroupSessionMessenger.DeliveryMode);
    /**
     * Sends a standard data object to other participants in the group session.
     * @paramLabel _
     * @paramLabel to
     * @paramLabel completion
     */
    send<Message>(param1: Message, to: GroupActivities.Participants, completion: (param0: (Error))=> void): void;
    /**
     * Sends a standard data object to other participants in the group session.
     * @paramLabel _
     * @paramLabel to
     * @paramLabel completion
     */
    send(param1: Foundation.Data, to: GroupActivities.Participants, completion: (param0: (Error))=> void): void;
    /**
     * Sends a standard data object to other participants in the group session.
     * @paramLabel _
     * @paramLabel to
     */
    send<Message>(param1: Message, to: GroupActivities.Participants): void;
    /**
     * Sends a standard data object to other participants in the group session.
     * @paramLabel _
     * @paramLabel to
     */
    send(param1: Foundation.Data, to: GroupActivities.Participants): void;
    /**
     * Returns the asynchronous sequence of messages that contain a generic data object.
     * @paramLabel of
     */
    messages<Message>(of: Message): GroupActivities.GroupSessionMessenger.Messages<Message>;
    /**
     * Returns the asynchronous sequence of messages that contain a generic data object.
     * @paramLabel of
     */
    messages(of: Foundation.Data): GroupActivities.GroupSessionMessenger.Messages<Foundation.Data>;
}