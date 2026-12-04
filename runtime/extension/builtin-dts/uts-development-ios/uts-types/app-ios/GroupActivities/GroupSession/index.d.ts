export * from "./Sessions"
export * from "./Event"
export * from "./State"

import * as Swift from 'Swift';
import * as Combine from 'Combine';
import * as GroupActivities from 'GroupActivities';
import * as Foundation from 'Foundation';

/**
 * A session for an in-progress activity that synchronizes content among participant devices.
 */
export class GroupSession<ActivityType>{
    /**
     * The unique identifier of the current session.
     */
    id: Foundation.UUID
    /**
     * The current state of the session.
     */
    state: GroupActivities.GroupSession
    $state: Combine.Published
    /**
     * The current activity associated with the session.
     */
    activity: ActivityType
    $activity: Combine.Published
    /**
     * The set of participants currently engaged in the activity.
     */
    activeParticipants: Swift.Set<GroupActivities.Participant>
    $activeParticipants: Combine.Published
    /**
     * The participant on the current device.
     */
    localParticipant: GroupActivities.Participant
    /**
     * Starts the shared activity on the current device.
     */
    join<ActivityType>(): void;
    /**
     * Leaves the current activity and stops receiving synchronized data.
     */
    leave<ActivityType>(): void;
    /**
     * Ends the activity for the entire group and stops the transfer
 
of synchronized data.
     */
    end<ActivityType>(): void;
    /**
     * Tells the system that your app needs to be in the foreground to continue an activity.
     */
    requestForegroundPresentation<ActivityType>(): void;
    /**
     * A textual representation of this instance.
     */
    description: Swift.String
    /**
     * Posts an event to the system, which displays the information in
 
the system UI.
     * @paramLabel _
     */
    showNotice<ActivityType>(param1: GroupActivities.GroupSessionEvent): void;
    /**
     * Posts an event to the system, which displays the information in
 
the system UI.
     * @paramLabel _
     */
    postEvent<ActivityType>(param1: GroupActivities.GroupSession): void;
}