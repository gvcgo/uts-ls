import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';

/**
 * An object that provides information relevant to a specific focus update from one view to another.
 */
export class UIFocusUpdateContext extends ObjectiveC.NSObject{
    /**
     * The item that was focused before the update. 
     */
    previouslyFocusedItem: UIKit.UIFocusItem
    /**
     * The item to be focused after the update. 
     */
    nextFocusedItem: UIKit.UIFocusItem
    /**
     * The view that was focused before the focus update.
     */
    previouslyFocusedView: UIKit.UIView
    /**
     * The view that takes the focus after the focus update.
     */
    nextFocusedView: UIKit.UIView
    /**
     * The heading in which the focus update is occurring.
     */
    focusHeading: UIKit.UIFocusHeading
    constructor();
}