import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as EventKit from 'EventKit';

/**
 * Details about a room where virtual conferences take place.
 */
export class EKVirtualConferenceRoomTypeDescriptor extends ObjectiveC.NSObject{
    /**
     * Creates an object that describes a location where a virtual conference takes place.
     * @paramLabel title
     * @paramLabel identifier
     */
    constructor(title: Swift.String, identifier: Swift.String);
    /**
     * The user-visible name of a room where virtual conferences take place, such as Personal Room or Team Room.
     */
    title: Swift.String
    /**
     * A unique string you choose that identifies the room.
     */
    identifier: Swift.String
}