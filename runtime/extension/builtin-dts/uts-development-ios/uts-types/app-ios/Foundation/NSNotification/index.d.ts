export * from "./Name"

import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';

/**
 * An object containing information broadcast to registered observers that bridges to 
; use 
 when you need reference semantics or other Foundation-specific behavior. 
 */
export class NSNotification extends ObjectiveC.NSObject{
    /**
     * The name of the notification.
     */
    name: Foundation.NSNotification.Name
    /**
     * The object associated with the notification.
     */
    object: any
    /**
     * The user information dictionary associated with the notification.
     */
    userInfo: 
    /**
     * Initializes a notification with a specified name, object, and user information.
     * @paramLabel name
     * @paramLabel object
     * @paramLabel userInfo
     */
    constructor(name: Foundation.NSNotification.Name, object: any, userInfo: );
    /**
     * Initializes a notification with a specified name, object, and user information.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * Initializes a notification with a specified name, object, and user information.
     */
    constructor();
    /**
     * Initializes a notification with a specified name, object, and user information.
     * @paramLabel name
     * @paramLabel object
     */
    constructor(name: Foundation.NSNotification.Name, object: any);
}