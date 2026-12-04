import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';

/**
 * A proxy for data that passes to an activity view controller.
 */
export class UIActivityItemProvider extends Foundation.Operation{
    /**
     * Initializes and returns a provider object with the specified placeholder data. 
     * @paramLabel placeholderItem
     */
    constructor(placeholderItem: any);
    /**
     * The placeholder object you specified at initialization time.
     */
    placeholderItem: any
    /**
     * The type of the activity object that is expecting the data. 
     */
    activityType: UIKit.UIActivity.ActivityType
    /**
     * Generates and returns the actual data-bearing object.
     */
    item: any
}