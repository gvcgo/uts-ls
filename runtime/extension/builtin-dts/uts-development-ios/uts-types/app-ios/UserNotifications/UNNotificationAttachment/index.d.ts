import * as ObjectiveC from 'ObjectiveC';
import * as UserNotifications from 'UserNotifications';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

/**
 * A media file associated with a notification.
 */
export class UNNotificationAttachment extends ObjectiveC.NSObject{
    /**
     * The unique identifier for the attachment.
     */
    identifier: Swift.String
    /**
     * The URL of the file for this attachment.
     */
    url: Foundation.URL
    /**
     * The UTI type of the attachment.
     */
    type: Swift.String
    /**
     * Creates an attachment object from the specified file and options.
     * @paramLabel identifier
     * @paramLabel url
     * @paramLabel options
     */
    constructor(identifier: Swift.String, url: Foundation.URL, options: );
}