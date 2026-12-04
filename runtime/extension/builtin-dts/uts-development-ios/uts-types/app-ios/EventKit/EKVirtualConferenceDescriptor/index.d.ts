import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as EventKit from 'EventKit';

/**
 * Details about a virtual conference that uses a custom room type.
 */
export class EKVirtualConferenceDescriptor extends ObjectiveC.NSObject{
    /**
     * Creates an object that describes a virtual conference, including a name and URL to join the conference.
     * @paramLabel title
     * @paramLabel urlDescriptors
     * @paramLabel conferenceDetails
     */
    constructor(title: Swift.String, urlDescriptors: EventKit.EKVirtualConferenceURLDescriptor[], conferenceDetails: Swift.String);
    /**
     * The user-visible name of the virtual conference.
     */
    title: Swift.String
    /**
     * An array that contains objects with details about where to join the virtual conference.
     */
    urlDescriptors: EventKit.EKVirtualConferenceURLDescriptor[]
    /**
     * Additional information about the conference that users may find helpful.
     */
    conferenceDetails: Swift.String
}