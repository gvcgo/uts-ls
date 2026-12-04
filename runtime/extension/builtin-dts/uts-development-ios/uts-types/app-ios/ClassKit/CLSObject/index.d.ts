import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';

/**
 * The abstract base class for objects managed by ClassKit.
 */
export class CLSObject extends ObjectiveC.NSObject{
    /**
     * The date on which the object was created.
     */
    dateCreated: Foundation.Date
    /**
     * The date on which the object was last modified.
     */
    dateLastModified: Foundation.Date
}