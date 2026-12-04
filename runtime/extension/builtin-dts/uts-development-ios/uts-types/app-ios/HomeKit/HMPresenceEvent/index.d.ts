import * as ObjectiveC from 'ObjectiveC';
import * as HomeKit from 'HomeKit';

/**
 * An event that triggers based on the presence of users in the home.
 */
export class HMPresenceEvent extends HomeKit.HMEvent{
    /**
     * Creates a new presence event with the specified event and user presence types.
     * @paramLabel presenceEventType
     * @paramLabel presenceUserType
     */
    constructor(presenceEventType: HomeKit.HMPresenceEventType, presenceUserType: HomeKit.HMPresenceEventUserType);
    /**
     * The event type that triggers the presence event.
     */
    presenceEventType: HomeKit.HMPresenceEventType
    /**
     * The user type whose presence triggers the event.
     */
    presenceUserType: HomeKit.HMPresenceEventUserType
}