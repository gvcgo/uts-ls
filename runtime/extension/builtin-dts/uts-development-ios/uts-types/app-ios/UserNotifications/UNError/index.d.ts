export * from "./Code"

import * as Swift from 'Swift';
import * as UserNotifications from 'UserNotifications';
import * as Foundation from 'Foundation';

/**
 * An object that represents a notification error.
 */
export class UNError{
    _nsError: Foundation.NSError
    /**
     * @paramLabel _nsError
     */
    constructor(_nsError: Foundation.NSError);
    /**
     * A static string that represents the user notification error domain.
     */
    static errorDomain: Swift.String
    /**
     * Notifications are not allowed.
     */
    static notificationsNotAllowed: UserNotifications.UNError.Code
    /**
     * The URL for an attachment was invalid.
     */
    static attachmentInvalidURL: UserNotifications.UNError.Code
    /**
     * The file type of an attachment is not supported. 
     */
    static attachmentUnrecognizedType: UserNotifications.UNError.Code
    /**
     * An attachment is too large. 
     */
    static attachmentInvalidFileSize: UserNotifications.UNError.Code
    /**
     * The specified attachment is not in the system data store. 
     */
    static attachmentNotInDataStore: UserNotifications.UNError.Code
    /**
     * An error occurred when trying to move an attachment to the system data store. 
     */
    static attachmentMoveIntoDataStoreFailed: UserNotifications.UNError.Code
    /**
     * The file for an attachment is corrupt. 
     */
    static attachmentCorrupt: UserNotifications.UNError.Code
    /**
     * The notification does not have an associated date, but should.  
     */
    static notificationInvalidNoDate: UserNotifications.UNError.Code
    /**
     * The notification has no user-facing content, but should. 
     */
    static notificationInvalidNoContent: UserNotifications.UNError.Code
    static contentProvidingObjectNotAllowed: UserNotifications.UNError.Code
    static contentProvidingInvalid: UserNotifications.UNError.Code
    static badgeInputInvalid: UserNotifications.UNError.Code
}