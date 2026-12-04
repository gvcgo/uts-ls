import * as Swift from 'Swift';
import * as GroupActivities from 'GroupActivities';

export namespace GroupSession{
    /**
     * A session-related event to display in the system UI.
     */
    export class Event<ActivityType>{
        /**
         * The participant that initiated the event.
         */
        originator: GroupActivities.Participant
        /**
         * A localized description of the event
         */
        localizedDescription: Swift.String
        /**
         * @paramLabel originator
         * @paramLabel localizedDescription
         */
        constructor<ActivityType>(originator: GroupActivities.Participant, localizedDescription: Swift.String);
    }
}