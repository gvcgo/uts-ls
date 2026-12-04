import * as ObjectiveC from 'ObjectiveC';
import * as HomeKit from 'HomeKit';

/**
 * A mutable event that triggers based on the presence of users in the home.
 */
export class HMMutablePresenceEvent extends HomeKit.HMPresenceEvent{
    /**
     * The event type that triggers the presence event.
     */
    presenceEventType: HomeKit.HMPresenceEventType
    /**
     * The user type whose presence triggers the event.
     */
    presenceUserType: HomeKit.HMPresenceEventUserType
    /**
     * @paramLabel presenceEventType
     * @paramLabel presenceUserType
     */
    constructor(presenceEventType: HomeKit.HMPresenceEventType, presenceUserType: HomeKit.HMPresenceEventUserType);
}