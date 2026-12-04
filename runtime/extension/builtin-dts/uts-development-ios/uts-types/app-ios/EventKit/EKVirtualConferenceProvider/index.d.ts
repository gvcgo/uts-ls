import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as EventKit from 'EventKit';

/**
 * An object that associates virtual conferencing details with an event object in a user’s calendar.
 */
export class EKVirtualConferenceProvider extends ObjectiveC.NSObject{
    /**
     * Provides an array of room types where events take place.
     * @paramLabel completionHandler
     */
    fetchAvailableRoomTypes(completionHandler: (param0: [EventKit.EKVirtualConferenceRoomTypeDescriptor[], Error])=> void): void;
    /**
     * Provides an array of room types where events take place.
     */
    fetchAvailableRoomTypes(): EventKit.EKVirtualConferenceRoomTypeDescriptor[];
    /**
     * Provides details about a virtual conference that takes place in a room the user selects.
     * @paramLabel identifier
     * @paramLabel completionHandler
     */
    fetchVirtualConference(identifier: Swift.String, completionHandler: (param0: [EventKit.EKVirtualConferenceDescriptor, Error])=> void): void;
    /**
     * Provides details about a virtual conference that takes place in a room the user selects.
     * @paramLabel identifier
     */
    fetchVirtualConference(identifier: Swift.String): EventKit.EKVirtualConferenceDescriptor;
    constructor();
}