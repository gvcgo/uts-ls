import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as EventKit from 'EventKit';

/**
 * Details about how users join a virtual conference, including a title and URL.
 */
export class EKVirtualConferenceURLDescriptor extends ObjectiveC.NSObject{
    /**
     * Creates a URL descriptor with the given title and URL.
     * @paramLabel title
     * @paramLabel url
     */
    constructor(title: Swift.String, url: Foundation.URL);
    /**
     * The user-visible name of a room where virtual conferences take place, such as Personal Room or Team Room.
     */
    title: Swift.String
    /**
     * The URL that users open to join a virtual conference.
     */
    url: Foundation.URL
}