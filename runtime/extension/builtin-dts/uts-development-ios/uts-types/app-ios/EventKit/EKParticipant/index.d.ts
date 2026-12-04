import * as ObjectiveC from 'ObjectiveC';
import * as EventKit from 'EventKit';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * A class that represents a participant in a calendar event.
 */
export class EKParticipant extends EventKit.EKObject{
    /**
     * The URL representing this participant.
     */
    url: Foundation.URL
    /**
     * The participant’s name.
     */
    name: Swift.String
    /**
     * The participant’s attendance status.
     */
    participantStatus: EventKit.EKParticipantStatus
    /**
     * The participant’s role in the event.
     */
    participantRole: EventKit.EKParticipantRole
    /**
     * The participant’s type.
     */
    participantType: EventKit.EKParticipantType
    /**
     * A Boolean value indicating whether this participant represents the owner of this account.
     */
    isCurrentUser: Swift.Bool
    /**
     * A predicate to use with the Contacts framework to retrieve the corresponding contact instance.
     */
    contactPredicate: Foundation.NSPredicate
    /**
     * Returns the address book record that represents the participant.
     * @paramLabel with
     */
    abRecord(_with: AnyObject): AnyObject;
    constructor();
}