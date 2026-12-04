import * as Attributes from 'Attributes';
import * as Swift from 'Swift';

/**
 * A structure that describes the view context for creating the views of a Live Activity.
 */
export class ActivityViewContext<Attributes>{
    /**
     * A unique identifier for the Live Activity.
     */
    activityID: Swift.String
    /**
     * A set of attributes that describe a Live Activity and its content at the time of its creation.
     */
    attributes: Attributes
    /**
     * The dynamic content of a Live Activity at the time of its creation.
     */
    state: Attributes.ContentState
}