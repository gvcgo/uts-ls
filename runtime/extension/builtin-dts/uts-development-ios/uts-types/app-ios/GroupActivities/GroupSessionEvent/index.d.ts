export * from "./Action"

import * as Foundation from 'Foundation';
import * as GroupActivities from 'GroupActivities';

/**
 * A session-related event that appears in the system UI.
 */
export class GroupSessionEvent{
    /**
     * The participant that initiated the event.
     */
    originator: GroupActivities.Participant
    /**
     * The reason for the event.
     */
    action: GroupActivities.GroupSessionEvent.Action
    /**
     * The URL to open when the participant taps the event link in the system UI.
     */
    url: Foundation.URL
    /**
     * Creates a new event with the specified participant and action details.
     * @paramLabel originator
     * @paramLabel action
     * @paramLabel url
     */
    constructor(originator: GroupActivities.Participant, action: GroupActivities.GroupSessionEvent.Action, url: Foundation.URL);
}