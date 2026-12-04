import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as Foundation from 'Foundation';

/**
 * A context object that provides information relevant to a specific focus update from one view to another.
 */
export class UITableViewFocusUpdateContext extends UIKit.UIFocusUpdateContext{
    /**
     * Returns the index path of the cell containing the context’s previously focused view.
     */
    previouslyFocusedIndexPath: Foundation.IndexPath
    /**
     * Returns the index path of the cell containing the context’s next focused view.
     */
    nextFocusedIndexPath: Foundation.IndexPath
    constructor();
}