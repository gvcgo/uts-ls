import * as ObjectiveC from 'ObjectiveC';
import * as ClassKit from 'ClassKit';
import * as Swift from 'Swift';

/**
 * An abstract base class for gathering information about an activity.
 */
export class CLSActivityItem extends ClassKit.CLSObject{
    /**
     * A human readable name for the activity item.
     */
    title: Swift.String
    /**
     * An identifier for the activity item.
     */
    identifier: Swift.String
}